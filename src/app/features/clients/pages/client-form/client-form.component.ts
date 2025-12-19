import { Client } from './../../models/client';
import { ClientService } from './../../services/client.service';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';


@Component({
  selector: 'app-client-form',
  standalone: true,
  templateUrl: './client-form.component.html',
  styleUrls: ['./client-form.component.scss'],
  imports: [CommonModule, ReactiveFormsModule, RouterModule]
})
export class ClientFormComponent implements OnInit {

  form!: FormGroup;

  // Controle se é edição
  editing = false;

  // ID vindo da URL
  id?: number;

  constructor(
    private fb: FormBuilder,
    private service: ClientService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {

    // Formulário reativo
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      income: [0, Validators.required]
    });

    // Recupera ID da rota
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    if (this.id) {
      this.editing = true;

      // Carrega cliente para edição
      this.service.getById(this.id).subscribe({
        next: (client) => this.form.patchValue(client)
      });
    }
  }

  save() {
    const client: Client = this.form.value as Client;

    if (this.editing) {
      this.service.update(this.id!, client).subscribe({
        next: () => this.router.navigate(['/clients'])
      });

    } else {
      this.service.create(client).subscribe({
        next: () => this.router.navigate(['/clients'])
      });
    }
  }

  cancel() {
    this.router.navigate(['/clients']);
  }
}
