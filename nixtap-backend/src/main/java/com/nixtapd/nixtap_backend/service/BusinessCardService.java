package com.nixtapd.nixtap_backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.nixtapd.nixtap_backend.entity.BusinessCard;
import com.nixtapd.nixtap_backend.repository.BusinessCardRepository;

@Service
public class BusinessCardService {

    @Autowired
    private BusinessCardRepository repository;

    // Save Business Card
    public BusinessCard saveCard(BusinessCard card) {
        return repository.save(card);
    }

    // Get All Business Cards
    public List<BusinessCard> getAllCards() {
        return repository.findAll();
    }

    // Get Card By Id
    public BusinessCard getCardById(Long id) {
        return repository.findById(id).orElse(null);
    }

    // Delete Card
    public void deleteCard(Long id) {
        repository.deleteById(id);
    }
}