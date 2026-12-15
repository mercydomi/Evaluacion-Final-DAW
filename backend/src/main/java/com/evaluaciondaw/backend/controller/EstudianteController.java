package com.evaluaciondaw.backend.controller;

import com.evaluaciondaw.backend.entity.Estudiante;
import com.evaluaciondaw.backend.repository.EstudianteRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/students")
public class EstudianteController {

    private final EstudianteRepository estudianteRepository;

    public EstudianteController(EstudianteRepository estudianteRepository) {
        this.estudianteRepository = estudianteRepository;
    }

    @GetMapping
    public List<Estudiante> listar() {
        return estudianteRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<?> crear(@Valid @RequestBody Estudiante estudiante) {
        if (estudianteRepository.existsByCodigo(estudiante.getCodigo())) {
            return conflicto("El código ya está registrado");
        }

        if (estudianteRepository.existsByDni(estudiante.getDni())) {
            return conflicto("El DNI ya está registrado");
        }

        Estudiante guardado = estudianteRepository.save(estudiante);
        return ResponseEntity.status(HttpStatus.CREATED).body(guardado);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable Long id, @Valid @RequestBody Estudiante datos) {
        Estudiante estudiante = estudianteRepository.findById(id).orElse(null);
        if (estudiante == null) {
            return noEncontrado();
        }

        if (!estudiante.getCodigo().equals(datos.getCodigo())
                && estudianteRepository.existsByCodigo(datos.getCodigo())) {
            return conflicto("El código ya está registrado");
        }

        if (!estudiante.getDni().equals(datos.getDni())
                && estudianteRepository.existsByDni(datos.getDni())) {
            return conflicto("El DNI ya está registrado");
        }

        estudiante.setCodigo(datos.getCodigo());
        estudiante.setDni(datos.getDni());
        estudiante.setNombres(datos.getNombres());
        estudiante.setApellidos(datos.getApellidos());
        estudiante.setCorreo(datos.getCorreo());
        estudiante.setCarreraProfesional(datos.getCarreraProfesional());

        return ResponseEntity.ok(estudianteRepository.save(estudiante));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id) {
        if (!estudianteRepository.existsById(id)) {
            return noEncontrado();
        }

        estudianteRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    private ResponseEntity<Map<String, String>> conflicto(String mensaje) {
        return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("mensaje", mensaje));
    }

    private ResponseEntity<Map<String, String>> noEncontrado() {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("mensaje", "Estudiante no encontrado"));
    }
}
