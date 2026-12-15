package com.evaluaciondaw.backend.repository;

import com.evaluaciondaw.backend.entity.Estudiante;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {

    boolean existsByCodigo(String codigo);

    boolean existsByDni(String dni);
}
