import { Component, OnInit } from '@angular/core';
import { Client } from '../../models/client';
import { ClientService } from '../../services/client.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './client-list.component.html',
  styleUrl: './client-list.component.scss'
})
export class ClientListComponent implements OnInit {

  clients: Client[] = [];

  constructor(
    private service: ClientService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.service.getAll().subscribe({
      next: data => this.clients = data
    });
  }

  goToCreate() {
    this.router.navigate(['/clients/new']);
  }

  goToEdit(id: number) {
    this.router.navigate(['/clients', id]);
  }

  delete(id: number) {
    if (confirm('Deseja excluir este cliente?')) {
      this.service.delete(id).subscribe({
        next: () => this.loadClients()
      });
    }
  }

}
