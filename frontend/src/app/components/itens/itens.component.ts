import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import { ItemService } from '../../services/item.service';
import { Item } from '../../models/item.model';

@Component({
  selector: 'app-itens',
  standalone: false,
  templateUrl: './itens.component.html',
  styleUrl: './itens.component.scss'
})
export class ItensComponent implements OnInit {
  form: FormGroup;
  itens: Item[] = [];
  colunas: string[] = ['id', 'nome', 'quantidade', 'categoria'];
  salvando = false;

  @ViewChild(FormGroupDirective) private formDirective!: FormGroupDirective;

  categorias = ['Reciclável', 'Reutilizável', 'Orgânico', 'Eletrônico', 'Outro'];

  constructor(private fb: FormBuilder, private itemService: ItemService) {
    this.form = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(2)]],
      quantidade: [1, [Validators.required, Validators.min(1)]],
      categoria: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.carregarItens();
  }

  carregarItens(): void {
    this.itemService.listar().subscribe(data => (this.itens = data));
  }

  salvar(): void {
    if (this.form.invalid) return;
    this.salvando = true;
    this.itemService.salvar(this.form.value as Item).subscribe({
      next: (novo) => {
        this.itens = [...this.itens, novo];
        this.formDirective.resetForm({ quantidade: 1 });
        this.salvando = false;
      },
      error: () => (this.salvando = false)
    });
  }
}
