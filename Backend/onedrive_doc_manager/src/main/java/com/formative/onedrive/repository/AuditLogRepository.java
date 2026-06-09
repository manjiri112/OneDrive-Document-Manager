package com.formative.onedrive.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.formative.onedrive.model.AuditLog;

public interface AuditLogRepository
        extends JpaRepository<AuditLog, Long> {
}