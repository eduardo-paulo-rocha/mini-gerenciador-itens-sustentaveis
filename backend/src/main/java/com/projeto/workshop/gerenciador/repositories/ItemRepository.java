package com.projeto.workshop.gerenciador.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.projeto.workshop.gerenciador.models.Item;

@Repository
public interface ItemRepository extends JpaRepository<Item, Long> {}
