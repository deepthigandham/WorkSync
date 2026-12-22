
package com.workload.workloadbalancer.dto;

public class EmployeeWorkloadReportDTO {

    private Long employeeId;
    private String employeeName;
    private int totalTasks;
    private int completedTasks;
    private int pendingTasks;
    private double totalWorkloadHours;
    private double workloadPercentage;

    // Constructor
    public EmployeeWorkloadReportDTO(Long employeeId,
            String employeeName, int totalTasks,
            int completedTasks, int pendingTasks,
            double totalWorkloadHours,
            double workloadPercentage) {

        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.totalTasks = totalTasks;
        this.completedTasks = completedTasks;
        this.pendingTasks = pendingTasks;
        this.totalWorkloadHours = totalWorkloadHours;
        this.workloadPercentage = workloadPercentage;
    }

    public Long getEmployeeId() {
        return employeeId;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public int getTotalTasks() {
        return totalTasks;
    }

    public int getCompletedTasks() {
        return completedTasks;
    }

    public int getPendingTasks() {
        return pendingTasks;
    }

    public double getTotalWorkloadHours() {
        return totalWorkloadHours;
    }

    public double getWorkloadPercentage() {
        return workloadPercentage;
    }
}
