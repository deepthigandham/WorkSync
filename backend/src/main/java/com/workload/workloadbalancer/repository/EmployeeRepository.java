package com.workload.workloadbalancer.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.workload.workloadbalancer.entity.Employee;

public interface EmployeeRepository
        extends JpaRepository<Employee, Long> {

}