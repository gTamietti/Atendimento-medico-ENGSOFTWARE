package com.agenda;

import com.agenda.controller.ProfissionalSaudeController;
import com.agenda.model.CategoriaEnum;
import com.agenda.model.ProfissionalSaude;
import com.agenda.repository.ProfissionalSaudeRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProfissionalSaudeControllerTest {

    @Mock ProfissionalSaudeRepository repository;
    @InjectMocks ProfissionalSaudeController controller;

    @Test
    void deveCriarProfissional() {
        ProfissionalSaude entrada = new ProfissionalSaude(null, "Dr. João", "11999999999", "Rua A, 10", CategoriaEnum.MEDICO, null);
        ProfissionalSaude salvo = new ProfissionalSaude(1L, "Dr. João", "11999999999", "Rua A, 10", CategoriaEnum.MEDICO, LocalDateTime.now());
        when(repository.save(any())).thenReturn(salvo);

        ResponseEntity<ProfissionalSaude> resp = controller.criar(entrada);

        assertEquals(HttpStatus.CREATED, resp.getStatusCode());
        assertEquals(1L, resp.getBody().getId());
    }

    @Test
    void deveListarProfissionais() {
        List<ProfissionalSaude> lista = List.of(
            new ProfissionalSaude(1L, "Ana", "11888", "Av. B", CategoriaEnum.PSICOLOGO, LocalDateTime.now()),
            new ProfissionalSaude(2L, "Bruno", "11777", "Av. C", CategoriaEnum.FISIOTERAPEUTA, LocalDateTime.now())
        );
        when(repository.findAllByOrderByNomeAsc()).thenReturn(lista);

        ResponseEntity<List<ProfissionalSaude>> resp = controller.listar();

        assertEquals(HttpStatus.OK, resp.getStatusCode());
        assertEquals(2, resp.getBody().size());
    }

    @Test
    void deveBuscarPorId() {
        ProfissionalSaude prof = new ProfissionalSaude(1L, "Dr. João", "11999", "Rua A", CategoriaEnum.MEDICO, LocalDateTime.now());
        when(repository.findById(1L)).thenReturn(Optional.of(prof));
        assertEquals(HttpStatus.OK, controller.buscar(1L).getStatusCode());
    }

    @Test
    void deveRetornar404QuandoNaoEncontrado() {
        when(repository.findById(99L)).thenReturn(Optional.empty());
        assertEquals(HttpStatus.NOT_FOUND, controller.buscar(99L).getStatusCode());
    }

    @Test
    void deveAlterarProfissional() {
        ProfissionalSaude existente = new ProfissionalSaude(1L, "Dr. João", "11999", "Rua A", CategoriaEnum.MEDICO, LocalDateTime.now());
        when(repository.findById(1L)).thenReturn(Optional.of(existente));
        when(repository.save(any())).thenReturn(existente);

        ProfissionalSaude dados = new ProfissionalSaude(null, "Dr. João Silva", "11888", "Av. B", CategoriaEnum.MEDICO, null);
        assertEquals(HttpStatus.OK, controller.atualizar(1L, dados).getStatusCode());
    }

    @Test
    void deveDeletarProfissional() {
        ProfissionalSaude prof = new ProfissionalSaude(1L, "Dr. João", "11999", "Rua A", CategoriaEnum.MEDICO, LocalDateTime.now());
        when(repository.findById(1L)).thenReturn(Optional.of(prof));

        ResponseEntity<?> resp = controller.deletar(1L);
        assertEquals(HttpStatus.OK, resp.getStatusCode());
        verify(repository, times(1)).delete(prof);
    }
}
