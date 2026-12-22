package com.workload.workloadbalancer.dto;

public class EmployeeWorkloadDTO {

    private Long employeeId;
    private String employeeName;
    private double weeklyCapacityHours;
    private double assignedHours;
    private double workloadPercentage;
    private String workloadStatus;

    public EmployeeWorkloadDTO(Long employeeId, String employeeName,
            double weeklyCapacityHours, double assignedHours,
            double workloadPercentage, String workloadStatus) {

        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.weeklyCapacityHours = weeklyCapacityHours;
        this.assignedHours = assignedHours;
        this.workloadPercentage = workloadPercentage;
        this.workloadStatus = workloadStatus;
    }

    public Long getEmployeeId() {
        return employeeId;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public double getWeeklyCapacityHours() {
        return weeklyCapacityHours;
    }

    public double getAssignedHours() {
        return assignedHours;
    }

    public double getWorkloadPercentage() {
        return workloadPercentage;
    }

    public String getWorkloadStatus() {
        return workloadStatus;
    }
}