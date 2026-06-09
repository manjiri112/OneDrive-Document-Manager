package com.formative.onedrive.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.formative.onedrive.model.FileData;

public interface FileRepository
        extends JpaRepository<FileData, Long> {

}