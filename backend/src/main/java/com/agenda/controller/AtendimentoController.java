package com.agenda.controller;

import com.agenda.model.Atendimento;
import com.agenda.repository.AtendimentoRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/atendimentos")
@CrossOrigin(origins = "*")
public class AtendimentoController {

    private final AtendimentoRepository repository;

    public AtendimentoController(AtendimentoRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public ResponseEntity<Atendimento> criar(@Valid @RequestBody Atendimento atendimento) {
        if (atendimento.getLinkVideoConferencia() == null || atendimento.getLinkVideoConferencia().isBlank()) {
            String uuid = UUID.randomUUID().toString().substring(0, 8);
            atendimento.setLinkVideoConferencia("https://meet.jit.si/agenda-" + uuid);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(atendimento));
    }

    @GetMapping
    public ResponseEntity<List<Atendimento>> listar() {
        return ResponseEntity.ok(repository.findAllByOrderByDataAscHorarioAsc());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> buscar(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> atualizar(@PathVariable Long id, @Valid @RequestBody Atendimento dados) {
        return repository.findById(id)
                .map(at -> {
                    at.setTitulo(dados.getTitulo());
                    at.setData(dados.getData());
                    at.setHorario(dados.getHorario());
                    at.setProfissionalSaude(dados.getProfissionalSaude());
                    if (dados.getLinkVideoConferencia() != null && !dados.getLinkVideoConferencia().isBlank()) {
                        at.setLinkVideoConferencia(dados.getLinkVideoConferencia());
                    }
                    return ResponseEntity.ok(repository.save(at));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletar(@PathVariable Long id) {
        return repository.findById(id)
                .map(at -> {
                    repository.delete(at);
                    return ResponseEntity.ok(Map.of("mensagem", "Atendimento removido com sucesso"));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
