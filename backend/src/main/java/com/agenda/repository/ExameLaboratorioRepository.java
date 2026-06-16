package com.agenda.repository;

import com.agenda.model.ExameLaboratorio;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ExameLaboratorioRepository extends JpaRepository<ExameLaboratorio, Long> {
    List<ExameLaboratorio> findByAtendimentoId(Long atendimentoId);
}
