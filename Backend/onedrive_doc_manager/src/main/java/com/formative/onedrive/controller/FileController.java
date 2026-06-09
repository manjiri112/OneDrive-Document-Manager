package com.formative.onedrive.controller;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.InputStreamResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.formative.onedrive.model.AuditLog;
import com.formative.onedrive.model.FileData;
import com.formative.onedrive.model.RenameRequest;
import com.formative.onedrive.model.TagRequest;
import com.formative.onedrive.repository.AuditLogRepository;
import com.formative.onedrive.repository.FileRepository;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class FileController {

	@Autowired
	private AuditLogRepository auditLogRepository;
	
	@Autowired
    private FileRepository fileRepository;

    @PostMapping("/upload")
    public String uploadFile(
            @RequestParam("file") MultipartFile file)
            throws IOException {

        String uploadDir = "C:/uploads/";

        File folder = new File(uploadDir);

        if (!folder.exists()) {
            folder.mkdirs();
        }

        String filePath =
                uploadDir + file.getOriginalFilename();

        file.transferTo(new File(filePath));

        FileData fileData = new FileData();

        fileData.setFileName(
                file.getOriginalFilename());

        fileData.setFileType(
                file.getContentType());

        fileData.setFilePath(filePath);

        fileRepository.save(fileData);
        
        AuditLog audit = new AuditLog();

        audit.setActionType("UPLOAD");
        audit.setFileName(file.getOriginalFilename());
        audit.setStatus("SUCCESS");

        auditLogRepository.save(audit);

        return "File Uploaded Successfully";
    }

    @GetMapping("/files")
    public List<FileData> getAllFiles() {

        return fileRepository.findAll();

    }
    @GetMapping("/download/{id}")
    public ResponseEntity<Resource> downloadFile(
            @PathVariable("id") Long id) throws IOException {

        FileData fileData =
                fileRepository.findById(id).orElse(null);

        if (fileData == null) {
            return ResponseEntity.notFound().build();
        }

        File file = new File(fileData.getFilePath());

        if (!file.exists()) {
            return ResponseEntity.notFound().build();
        }

        InputStreamResource resource =
                new InputStreamResource(
                        new FileInputStream(file));

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" +
                        file.getName() + "\"")
                .contentLength(file.length())
                .contentType(org.springframework.http.MediaType.APPLICATION_OCTET_STREAM)
                .body(resource);
    }
    @DeleteMapping("/delete/{id}")
    public String deleteFile(
            @PathVariable("id") Long id) {

        FileData fileData =
                fileRepository.findById(id).orElse(null);

        if(fileData == null){
            return "File Not Found";
        }

        File file =
                new File(fileData.getFilePath());

        if(file.exists()){
            file.delete();
        }
        fileRepository.deleteById(id);
        
        AuditLog audit = new AuditLog();

        audit.setActionType("DELETE");
        audit.setFileName(fileData.getFileName());
        audit.setStatus("SUCCESS");

        auditLogRepository.save(audit);

        return "File Deleted Successfully";
    }
    @PutMapping("/rename/{id}")
    public String renameFile(
            @PathVariable("id") Long id,
            @RequestBody RenameRequest request) {

        FileData fileData =
                fileRepository.findById(id).orElse(null);

        if (fileData == null) {
            return "File Not Found";
        }

        String oldName = fileData.getFileName();

        fileData.setFileName(request.getNewName());

        fileRepository.save(fileData);

        AuditLog audit = new AuditLog();

        audit.setActionType("RENAME");
        audit.setFileName(oldName + " -> " + request.getNewName());
        audit.setStatus("SUCCESS");

        auditLogRepository.save(audit);

        return "File Renamed Successfully";
    }
    @PutMapping("/tags/{id}")
    public String updateTags(
            @PathVariable("id") Long id,
            @RequestBody TagRequest request) {

        FileData fileData =
                fileRepository.findById(id).orElse(null);

        if (fileData == null) {
            return "File Not Found";
        }

        fileData.setTags(request.getTags());

        fileRepository.save(fileData);

        AuditLog audit = new AuditLog();

        audit.setActionType("TAG_UPDATE");
        audit.setFileName(fileData.getFileName());
        audit.setStatus("SUCCESS");

        auditLogRepository.save(audit);

        return "Tags Updated Successfully";
    }
    @GetMapping("/preview/{id}")
    public ResponseEntity<Resource> previewFile(
            @PathVariable("id") Long id)
            throws IOException {

        FileData fileData =
                fileRepository.findById(id).orElse(null);

        if (fileData == null) {
            return ResponseEntity.notFound().build();
        }

        File file =
                new File(fileData.getFilePath());

        if (!file.exists()) {
            return ResponseEntity.notFound().build();
        }

        InputStreamResource resource =
                new InputStreamResource(
                        new FileInputStream(file));

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "inline; filename=\"" +
                        file.getName() + "\"")
                .contentLength(file.length())
                .contentType(
                    org.springframework.http.MediaType.parseMediaType(
                        fileData.getFileType()
                    )
                )
                .body(resource);
    }
}