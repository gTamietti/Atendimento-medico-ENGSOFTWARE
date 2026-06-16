package com.agenda.controller;

import com.agenda.model.Receita;
import com.agenda.repository.ReceitaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/receitas")
@CrossOrigin(origins = "*")
public class ReceitaController {

    private final ReceitaRepository repository;

    public ReceitaController(ReceitaRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/atendimento/{atendimentoId}")
    public ResponseEntity<List<Receita>> listarPorAtendimento(@PathVariable Long atendimentoId) {
        return ResponseEntity.ok(repository.findByAtendimentoId(atendimentoId));
    }

    @PostMapping
    public ResponseEntity<Receita> criar(@RequestBody Receita receita) {
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(receita));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletar(@PathVariable Long id) {
        return repository.findById(id)
                .map(r -> {
                    repository.delete(r);
                    return ResponseEntity.ok(Map.of("mensagem", "Receita removida com sucesso"));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
