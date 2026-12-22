package com.workload.workloadbalancer.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.workload.workloadbalancer.entity.Employee;
import com.workload.workloadbalancer.repository.EmployeeRepository;
import com.workload.workloadbalancer.entity.Task;
import com.workload.workloadbalancer.repository.TaskRepository;
import com.workload.workloadbalancer.dto.EmployeeWorkloadDTO;
import com.workload.workloadbalancer.dto.EmployeeWorkloadReportDTO;
@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final TaskRepository taskRepository;

    public EmployeeService(EmployeeRepository employeeRepository,TaskRepository taskRepository) {
        this.employeeRepository = employeeRepository;
        this.taskRepository = taskRepository;
    }

    // Add Employee
    public Employee addEmployee(Employee employee) {
        return employeeRepository.save(employee);
    }

    // Get All Employees
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    // Get Employee By ID
    public Employee getEmployeeById(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
    }

    // Delete Employee
    public void deleteEmployee(Long id) {
        employeeRepository.deleteById(id);
    }
    public double calculateWorkload(Long employeeId) {

        Employee employee = getEmployeeById(employeeId);

        List<Task> tasks = taskRepository.findByAssignedEmployeeId(employeeId);

        double totalHours = 0;

        for (Task task : tasks) {

            if (!task.getStatus().equalsIgnoreCase("COMPLETED")
                    && !task.getStatus().equalsIgnoreCase("CANCELLED")) {

                totalHours += task.getEstimatedHours();
            }
        }
        if (employee.getWeeklyCapacityHours() <= 0) {
            throw new RuntimeException("Employee capacity must be greater than zero");
        }

        return (totalHours / employee.getWeeklyCapacityHours()) * 100;
    }
    public String checkWorkloadStatus(Long employeeId) {

        double workload = calculateWorkload(employeeId);

        if (workload > 100) {
            return "OVERLOADED";
        }
        else if (workload >= 80) {
            return "HIGH WORKLOAD";
        }
        else {
            return "AVAILABLE";
        }
    }
    public List<EmployeeWorkloadDTO> getAllEmployeeWorkloads() {

        List<Employee> employees = employeeRepository.findAll();

        List<EmployeeWorkloadDTO> workloadList = new java.util.ArrayList<>();

        for (Employee employee : employees) {

            double workload = calculateWorkload(employee.getId());

            double assignedHours =
                    (workload / 100) * employee.getWeeklyCapacityHours();

            String status = checkWorkloadStatus(employee.getId());

            EmployeeWorkloadDTO dto = new EmployeeWorkloadDTO(
                    employee.getId(),
                    employee.getName(),
                    employee.getWeeklyCapacityHours(),
                    assignedHours,
                    workload,
                    status
            );

            workloadList.add(dto);
        }

        return workloadList;
    }

public List<EmployeeWorkloadReportDTO> getEmployeeWorkloadReports() {

    List<Employee> employees = employeeRepository.findAll();

    List<EmployeeWorkloadReportDTO> reports = new java.util.ArrayList<>();

    for (Employee employee : employees) {

        List<Task> tasks = taskRepository.findByAssignedEmployeeId(employee.getId());

        int totalTasks = tasks.size();
        int completedTasks = 0;
        int pendingTasks = 0;
        double totalHours = 0;

        for (Task task : tasks) {

            if ("COMPLETED".equalsIgnoreCase(task.getStatus())) {
                completedTasks++;
            } else if (!"CANCELLED".equalsIgnoreCase(task.getStatus())) {
                pendingTasks++;
                totalHours += task.getEstimatedHours();
            }
        }

        double workloadPercentage = 0;

        if (employee.getWeeklyCapacityHours() > 0) {
            workloadPercentage = (totalHours /
                    employee.getWeeklyCapacityHours()) * 100;
        }

        EmployeeWorkloadReportDTO report =
                new EmployeeWorkloadReportDTO(
                        employee.getId(),
                        employee.getName(),
                        totalTasks,
                        completedTasks,
                        pendingTasks,
                        totalHours,
                        workloadPercentage
                );

        reports.add(report);
    }

    return reports;
}
   
}