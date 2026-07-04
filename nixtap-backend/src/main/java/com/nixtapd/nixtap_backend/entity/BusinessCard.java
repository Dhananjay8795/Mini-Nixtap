package com.nixtapd.nixtap_backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "business_card")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BusinessCard {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String designation;

    private String company;

    private String email;

    private String phone;

    private String website;

    private String linkedin;

    private String github;
}