package com.projeto.workshop.gerenciador.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.projeto.workshop.gerenciador.models.Item;
import com.projeto.workshop.gerenciador.services.ItemService;

@RestController
@RequestMapping("/api/itens")
public class ItemController {

	@Autowired
	private ItemService service;
	
	@GetMapping
	public List<Item> listar(){
		return service.listarTodos();
	}
	
	@PostMapping
	public Item salvar(@RequestBody Item registro) {
		return service.salvar(registro);
	}
}
