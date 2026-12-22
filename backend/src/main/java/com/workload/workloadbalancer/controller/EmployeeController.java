package com.workload.workloadbalancer.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.workload.workloadbalancer.entity.Employee;
import com.workload.workloadbalancer.service.EmployeeService;
import com.workload.workloadbalancer.dto.EmployeeWorkloadDTO;
import com.workload.workloadbalancer.dto.EmployeeWorkloadReportDTO;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // Add Employee
    @PostMapping
    public Employee addEmployee(@RequestBody Employee employee) {
        return employeeService.addEmployee(employee);
    }

    // Get All Employees
    @GetMapping
    public List<Employee> getAllEmployees() {
        return employeeService.getAllEmployees();
    }

    // Get Employee By ID
    @GetMapping("/{id}")
    public Employee getEmployeeById(@PathVariable Long id) {
        return employeeService.getEmployeeById(id);
    }

    // Delete Employee
    @DeleteMapping("/{id}")
    public String deleteEmployee(@PathVariable Long id) {
        employeeService.deleteEmployee(id);
        return "Employee deleted successfully";
    }
 // Update Employee
    @PutMapping("/{id}")
    public Employee updateEmployee(
            @PathVariable Long id,
            @RequestBody Employee employee) {

        Employee existingEmployee = employeeService.getEmployeeById(id);

        existingEmployee.setName(employee.getName());
        existingEmployee.setEmail(employee.getEmail());
        existingEmployee.setDepartment(employee.getDepartment());
        existingEmployee.setDesignation(employee.getDesignation());
        existingEmployee.setWeeklyCapacityHours(
                employee.getWeeklyCapacityHours());

        return employeeService.addEmployee(existingEmployee);
    }
    @GetMapping("/{id}/workload")
    public String getEmployeeWorkload(@PathVariable Long id) {

        double workload = employeeService.calculateWorkload(id);

        return "Employee Workload: " + workload + "%";
    }
    @GetMapping("/{id}/workload-status")
    public String getWorkloadStatus(@PathVariable Long id) {

        return employeeService.checkWorkloadStatus(id);
    }
    @GetMapping("/workload-dashboard")
    public List<EmployeeWorkloadDTO> getWorkloadDashboard() {

        return employeeService.getAllEmployeeWorkloads();
    }
 // Employee Workload Report
    @GetMapping("/workload-report")
    public List<EmployeeWorkloadReportDTO> getEmployeeWorkloadReports() {
        return employeeService.getEmployeeWorkloadReports();
    }
}