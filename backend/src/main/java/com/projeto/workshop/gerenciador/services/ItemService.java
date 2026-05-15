package com.projeto.workshop.gerenciador.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.projeto.workshop.gerenciador.models.Item;
import com.projeto.workshop.gerenciador.repositories.ItemRepository;

@Service
public class ItemService {

	@Autowired
	private ItemRepository repository;
	
	public List<Item> listarTodos(){
		return repository.findAll();
	}
	
	public Item salvar(Item registro) {
		registro.setNome(registro.getNome().toUpperCase());
		return repository.save(registro);
	}
}
