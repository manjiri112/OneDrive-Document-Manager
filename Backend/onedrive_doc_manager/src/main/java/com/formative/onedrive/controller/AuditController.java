package com.formative.onedrive.controller;

import java.util.List;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.formative.onedrive.model.AuditLog;
import com.formative.onedrive.repository.AuditLogRepository;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class AuditController {

    @Autowired
    private AuditLogRepository auditLogRepository;

    @GetMapping("/audit")
    public List<AuditLog> getLogs() {

        return auditLogRepository.findAll();
    }
}