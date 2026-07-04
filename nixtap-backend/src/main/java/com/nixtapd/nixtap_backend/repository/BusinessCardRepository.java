package com.nixtapd.nixtap_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.nixtapd.nixtap_backend.entity.BusinessCard;

@Repository
public interface BusinessCardRepository extends JpaRepository<BusinessCard, Long> {

}