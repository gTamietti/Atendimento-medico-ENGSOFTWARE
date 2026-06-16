package com.agenda.repository;

import com.agenda.model.CategoriaEnum;
import com.agenda.model.ProfissionalSaude;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProfissionalSaudeRepository extends JpaRepository<ProfissionalSaude, Long> {
    List<ProfissionalSaude> findAllByOrderByNomeAsc();
    List<ProfissionalSaude> findByNomeContainingIgnoreCase(String nome);
    List<ProfissionalSaude> findByCategoria(CategoriaEnum categoria);
}
