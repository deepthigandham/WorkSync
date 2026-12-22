package com.workload.workloadbalancer.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.workload.workloadbalancer.entity.Task;

public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findByAssignedEmployeeId(Long employeeId);
    List<Task> findByStatusIgnoreCase(String status);
    List<Task> findByPriorityIgnoreCase(String priority);
    List<Task> findByStatusIgnoreCaseAndPriorityIgnoreCase(
            String status, String priority);
    List<Task> findByTitleContainingIgnoreCase(String title);

}