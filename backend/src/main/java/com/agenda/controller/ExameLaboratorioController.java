package com.agenda.controller;

import com.agenda.model.ExameLaboratorio;
import com.agenda.repository.ExameLaboratorioRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/exames")
@CrossOrigin(origins = "*")
public class ExameLaboratorioController {

    private final ExameLaboratorioRepository repository;

    public ExameLaboratorioController(ExameLaboratorioRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/atendimento/{atendimentoId}")
    public ResponseEntity<List<ExameLaboratorio>> listarPorAtendimento(@PathVariable Long atendimentoId) {
        return ResponseEntity.ok(repository.findByAtendimentoId(atendimentoId));
    }

    @PostMapping
    public ResponseEntity<ExameLaboratorio> criar(@RequestBody ExameLaboratorio exame) {
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(exame));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletar(@PathVariable Long id) {
        return repository.findById(id)
                .map(e -> {
                    repository.delete(e);
                    return ResponseEntity.ok(Map.of("mensagem", "Exame removido com sucesso"));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
