
package com.workload.workloadbalancer.service;

import java.util.List;
import java.time.LocalDate;
import java.util.ArrayList;

import org.springframework.stereotype.Service;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;

import com.workload.workloadbalancer.entity.Task;
import com.workload.workloadbalancer.entity.Employee;
import com.workload.workloadbalancer.repository.TaskRepository;
import com.workload.workloadbalancer.repository.EmployeeRepository;

@Service
public class TaskService {

    private final TaskRepository taskRepository;
    private final EmployeeRepository employeeRepository;

    public TaskService(TaskRepository taskRepository,
                       EmployeeRepository employeeRepository) {

        this.taskRepository = taskRepository;
        this.employeeRepository = employeeRepository;
    }

    // Add Task
    public Task addTask(Task task) {
        return taskRepository.save(task);
    }

    // Assign Task to Employee with Capacity Check
    public Task assignTask(Task task, Long employeeId) {

        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        double capacity = employee.getWeeklyCapacityHours();

        if (capacity <= 0) {
            throw new RuntimeException("Employee capacity must be greater than zero");
        }

        double currentWorkload = 0;

        List<Task> existingTasks =
                taskRepository.findByAssignedEmployeeId(employeeId);

        for (Task existingTask : existingTasks) {

            if (!"COMPLETED".equalsIgnoreCase(existingTask.getStatus())
                    && !"CANCELLED".equalsIgnoreCase(existingTask.getStatus())) {

                currentWorkload += existingTask.getEstimatedHours();
            }
        }

        if (currentWorkload + task.getEstimatedHours() > capacity) {
            throw new RuntimeException("Employee does not have enough capacity");
        }

        task.setAssignedEmployee(employee);

        return taskRepository.save(task);
    }

    // Get All Tasks
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    // Get Task By ID
    public Task getTaskById(Long id) {

        return taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));
    }

    // Delete Task
    public void deleteTask(Long id) {
        taskRepository.deleteById(id);
    }

    // Get Tasks By Employee
    public List<Task> getTasksByEmployee(Long employeeId) {
        return taskRepository.findByAssignedEmployeeId(employeeId);
    }

    // Update Task Status
    public Task updateTaskStatus(Long taskId, String status) {

        Task task = getTaskById(taskId);

        task.setStatus(status);

        return taskRepository.save(task);
    }
 // Automatically assign all unassigned tasks
    public List<Task> autoAssignAllTasks() {

        List<Task> allTasks = taskRepository.findAll();
        List<Task> assignedTasks = new ArrayList<>();

        for (Task task : allTasks) {

            // Skip tasks that are already assigned
            if (task.getAssignedEmployee() != null) {
                continue;
            }

            // Find employee with lowest workload
            List<Employee> employees = employeeRepository.findAll();

            Employee bestEmployee = null;
            double lowestWorkload = Double.MAX_VALUE;

            for (Employee employee : employees) {

                double capacity = employee.getWeeklyCapacityHours();

                if (capacity <= 0) {
                    continue;
                }

                List<Task> employeeTasks =
                        taskRepository.findByAssignedEmployeeId(employee.getId());

                double totalHours = 0;

                for (Task existingTask : employeeTasks) {
                    if (!"COMPLETED".equalsIgnoreCase(existingTask.getStatus())
                            && !"CANCELLED".equalsIgnoreCase(existingTask.getStatus())) {
                        totalHours += existingTask.getEstimatedHours();
                    }
                }

                double workload = (totalHours / capacity) * 100;

                if (totalHours + task.getEstimatedHours() <= capacity
                        && workload < lowestWorkload) {

                    lowestWorkload = workload;
                    bestEmployee = employee;
                }
            }

            if (bestEmployee != null) {
                task.setAssignedEmployee(bestEmployee);
                assignedTasks.add(taskRepository.save(task));
            }
        }

        return assignedTasks;
    }
    // Redistribute Task
    public Task redistributeTask(Long taskId) {

        Task task = getTaskById(taskId);

        if ("COMPLETED".equalsIgnoreCase(task.getStatus())
                || "CANCELLED".equalsIgnoreCase(task.getStatus())) {

            throw new RuntimeException(
                    "Completed or cancelled tasks cannot be redistributed");
        }

        if (task.getAssignedEmployee() == null) {
            throw new RuntimeException("Task is not currently assigned to any employee");
        }

        Long currentEmployeeId = task.getAssignedEmployee().getId();

        List<Employee> employees = employeeRepository.findAll();

        Employee bestEmployee = null;
        double lowestWorkload = Double.MAX_VALUE;

        for (Employee employee : employees) {

            if (employee.getId().equals(currentEmployeeId)) {
                continue;
            }

            double capacity = employee.getWeeklyCapacityHours();

            if (capacity <= 0) {
                continue;
            }

            List<Task> tasks =
                    taskRepository.findByAssignedEmployeeId(employee.getId());

            double totalHours = 0;

            for (Task existingTask : tasks) {

                if (!"COMPLETED".equalsIgnoreCase(existingTask.getStatus())
                        && !"CANCELLED".equalsIgnoreCase(existingTask.getStatus())) {

                    totalHours += existingTask.getEstimatedHours();
                }
            }

            double workload = (totalHours / capacity) * 100;

            if (totalHours + task.getEstimatedHours() <= capacity
                    && workload < lowestWorkload) {

                lowestWorkload = workload;
                bestEmployee = employee;
            }
        }

        if (bestEmployee == null) {
            throw new RuntimeException(
                    "No suitable employee available for redistribution");
        }

        task.setAssignedEmployee(bestEmployee);

        return taskRepository.save(task);
    }

    // Update Task Details
    public Task updateTask(Long taskId, Task updatedTask) {

        Task existingTask = getTaskById(taskId);

        existingTask.setTitle(updatedTask.getTitle());
        existingTask.setDescription(updatedTask.getDescription());
        existingTask.setEstimatedHours(updatedTask.getEstimatedHours());
        existingTask.setPriority(updatedTask.getPriority());
        existingTask.setDeadline(updatedTask.getDeadline());

        return taskRepository.save(existingTask);
    }

    // Get Overdue Tasks
    public List<Task> getOverdueTasks() {

        List<Task> tasks = taskRepository.findAll();

        List<Task> overdueTasks = new ArrayList<>();

        for (Task task : tasks) {

            if (task.getDeadline() != null
                    && task.getDeadline().isBefore(LocalDate.now())
                    && !"COMPLETED".equalsIgnoreCase(task.getStatus())
                    && !"CANCELLED".equalsIgnoreCase(task.getStatus())) {

                overdueTasks.add(task);
            }
        }

        return overdueTasks;
    }

    // Get Tasks By Status
    public List<Task> getTasksByStatus(String status) {
        return taskRepository.findByStatusIgnoreCase(status);
    }
 // Get Tasks By Priority
    public List<Task> getTasksByPriority(String priority) {

        return taskRepository.findByPriorityIgnoreCase(priority);
    }
 // Get Tasks By Status and Priority
    public List<Task> getTasksByStatusAndPriority(
            String status, String priority) {

        return taskRepository
                .findByStatusIgnoreCaseAndPriorityIgnoreCase(status, priority);
    }
 // Get Tasks with Pagination and Sorting
    public Page<Task> getTasksWithPagination(
            int page, int size, String sortBy, String direction) {

        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();

        PageRequest pageable = PageRequest.of(page, size, sort);

        return taskRepository.findAll(pageable);
    }
 // Search Tasks By Title
    public List<Task> searchTasksByTitle(String title) {
        return taskRepository.findByTitleContainingIgnoreCase(title);
    }
}
