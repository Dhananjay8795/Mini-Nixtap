package com.nixtapd.nixtap_backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.nixtapd.nixtap_backend.entity.BusinessCard;
import com.nixtapd.nixtap_backend.service.BusinessCardService;

@RestController
@RequestMapping("/api/cards")
@CrossOrigin(origins = "http://localhost:5173")
public class BusinessCardController {

    @Autowired
    private BusinessCardService service;

    // Save Card
    @PostMapping
    public BusinessCard saveCard(@RequestBody BusinessCard card) {
        return service.saveCard(card);
    }

    // Get All Cards
    @GetMapping
    public List<BusinessCard> getAllCards() {
        return service.getAllCards();
    }

    // Get Card By ID
    @GetMapping("/{id}")
    public BusinessCard getCardById(@PathVariable Long id) {
        return service.getCardById(id);
    }

    // Delete Card
    @DeleteMapping("/{id}")
    public String deleteCard(@PathVariable Long id) {
        service.deleteCard(id);
        return "Business Card Deleted Successfully";
    }
}