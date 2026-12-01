package com.udhayanidhi.fitly.model;

import jakarta.persistence.*;

@Entity
@Table(name = "resume_files")
public class ResumeFile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(optional = false)
    @JoinColumn(name = "resume_id", unique = true)
    private Resume resume;

    @Lob
    @Column(columnDefinition = "LONGBLOB")
    private byte[] data;

    public Long getId() { return id; }
    public Resume getResume() { return resume; }
    public void setResume(Resume resume) { this.resume = resume; }
    public byte[] getData() { return data; }
    public void setData(byte[] data) { this.data = data; }
}