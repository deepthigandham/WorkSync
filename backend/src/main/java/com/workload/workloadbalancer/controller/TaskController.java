package com.workload.workloadbalancer.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;
import org.springframework.data.domain.Page;
import com.workload.workloadbalancer.entity.Task;
import com.workload.workloadbalancer.service.TaskService;
import jakarta.validation.Valid;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    // Add Task
    @PostMapping
    public Task addTask(@Valid @RequestBody Task task) {
        return taskService.addTask(task);
    }

    // Get All Tasks
    @GetMapping
    public List<Task> getAllTasks() {
        return taskService.getAllTasks();
    }

    // Get Task By ID
    @GetMapping("/{id}")
    public Task getTaskById(@PathVariable Long id) {
        return taskService.getTaskById(id);
    }

    // Delete Task
    @DeleteMapping("/{id}")
    public String deleteTask(@PathVariable Long id) {
        taskService.deleteTask(id);
        return "Task deleted successfully";
    }
    @PostMapping("/assign/{employeeId}")
    public Task assignTask(@Valid @RequestBody Task task,
                           @PathVariable Long employeeId) {

        return taskService.assignTask(task, employeeId);
    }
    @GetMapping("/employee/{employeeId}")
    public List<Task> getTasksByEmployee(@PathVariable Long employeeId) {

        return taskService.getTasksByEmployee(employeeId);
    }
    @PutMapping("/{taskId}/status")
    public Task updateTaskStatus(
            @PathVariable Long taskId,
            @RequestParam String status) {

        return taskService.updateTaskStatus(taskId, status);
    }
    @PostMapping("/auto-assign")
    public List<Task> autoAssignAllTasks() {
        return taskService.autoAssignAllTasks();
    }
    @PutMapping("/{taskId}/redistribute")
    public Task redistributeTask(@PathVariable Long taskId) {

        return taskService.redistributeTask(taskId);
    }
    @PutMapping("/{taskId}")
    public Task updateTask(
            @PathVariable Long taskId,
            @RequestBody Task updatedTask) {

        return taskService.updateTask(taskId, updatedTask);
    }
    @GetMapping("/overdue")
    public List<Task> getOverdueTasks() {

        return taskService.getOverdueTasks();
    }
    @GetMapping("/status/{status}")
    public List<Task> getTasksByStatus(@PathVariable String status) {

        return taskService.getTasksByStatus(status);
    }
    @GetMapping("/priority/{priority}")
    public List<Task> getTasksByPriority(@PathVariable String priority) {

        return taskService.getTasksByPriority(priority);
    }
    @GetMapping("/filter")
    public List<Task> getTasksByStatusAndPriority(
            @RequestParam String status,
            @RequestParam String priority) {

        return taskService.getTasksByStatusAndPriority(status, priority);
    }
    @GetMapping("/page")
    public Page<Task> getTasksWithPagination(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String direction) {

        return taskService.getTasksWithPagination(
                page, size, sortBy, direction);
    }
 // Search Tasks By Title
    @GetMapping("/search")
    public List<Task> searchTasksByTitle(@RequestParam String title) {
        return taskService.searchTasksByTitle(title);
    }
    
}