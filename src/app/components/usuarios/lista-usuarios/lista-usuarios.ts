import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Usuario } from '../../../models/usuario.model';
import { FormUsuarios } from '../form-usuarios/form-usuarios';
import { UsuarioService } from '../../../services/usuarios';
import { FormsModule } from '@angular/forms';
 
@Component({
  selector: 'app-lista-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule, FormUsuarios],
  templateUrl: './lista-usuarios.html',
  styleUrls: ['./lista-usuarios.css'],
})
export class ListaUsuarios implements OnInit {
  usuarios : Usuario[] = [];
  usuarioSeleccionado : Usuario | null = null;
  mostrarFormulario : boolean = false;
 
  constructor(private usuarioService : UsuarioService){}
 
  ngOnInit(): void {
    this.cargarUsuarios();
  }
  cargarUsuarios() : void{
    this.usuarios = this.usuarioService.getUsuarios();
  }
abrirFormulario() : void{
  this.usuarioSeleccionado = null;
  this.mostrarFormulario = true;
}
abrirFormularioEdicion(usuario : Usuario) : void{
  this.usuarioSeleccionado = usuario;
  this.mostrarFormulario = true;
}
guardarUsuario(usuario : Usuario) : void{
  if(usuario.id){
    this.usuarioService.updateUsuario(usuario);
  }else{
      this.usuarioService.addUsuario(usuario);
    }
    this.mostrarFormulario = false;
    this.cargarUsuarios();
}
editarUsuario(usuario : Usuario) : void{
  this.usuarioSeleccionado = usuario;
  this.mostrarFormulario = true;
}
eliminarUsuario(id : number) : void{
  this.usuarioService.deleteUsuario(id);
  this.cargarUsuarios();
}
 cerrarFormulario() : void{
    this.mostrarFormulario = false;
  }
 
}