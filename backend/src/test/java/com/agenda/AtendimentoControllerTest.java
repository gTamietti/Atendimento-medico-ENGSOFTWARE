package com.agenda;

import com.agenda.controller.AtendimentoController;
import com.agenda.model.Atendimento;
import com.agenda.model.CategoriaEnum;
import com.agenda.model.ProfissionalSaude;
import com.agenda.repository.AtendimentoRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AtendimentoControllerTest {

    @Mock AtendimentoRepository repository;
    @InjectMocks AtendimentoController controller;

    ProfissionalSaude prof = new ProfissionalSaude(1L, "Dr. João", "11999", "Rua A", CategoriaEnum.MEDICO, LocalDateTime.now());

    @Test
    void deveCriarAtendimentoComLinkJitsiGerado() {
        Atendimento entrada = new Atendimento(null, "Consulta", LocalDate.now(), LocalTime.of(10, 0), null, prof, null);
        Atendimento salvo = new Atendimento(1L, "Consulta", LocalDate.now(), LocalTime.of(10, 0), "https://meet.jit.si/agenda-abc12345", prof, LocalDateTime.now());
        when(repository.save(any())).thenReturn(salvo);

        ResponseEntity<Atendimento> resp = controller.criar(entrada);

        assertEquals(HttpStatus.CREATED, resp.getStatusCode());
        assertTrue(resp.getBody().getLinkVideoConferencia().startsWith("https://meet.jit.si/agenda-"));
    }

    @Test
    void deveCriarAtendimentoMantendoLinkExistente() {
        String linkExistente = "https://meet.jit.si/meu-link-customizado";
        Atendimento entrada = new Atendimento(null, "Consulta", LocalDate.now(), LocalTime.of(10, 0), linkExistente, prof, null);
        when(repository.save(any())).thenAnswer(inv -> {
            Atendimento a = inv.getArgument(0);
            return new Atendimento(1L, a.getTitulo(), a.getData(), a.getHorario(), a.getLinkVideoConferencia(), a.getProfissionalSaude(), LocalDateTime.now());
        });

        ResponseEntity<Atendimento> resp = controller.criar(entrada);
        assertEquals(linkExistente, resp.getBody().getLinkVideoConferencia());
    }

    @Test
    void deveListarAtendimentos() {
        when(repository.findAllByOrderByDataAscHorarioAsc()).thenReturn(List.of());
        assertEquals(HttpStatus.OK, controller.listar().getStatusCode());
    }

    @Test
    void deveBuscarPorId() {
        Atendimento at = new Atendimento(1L, "Consulta", LocalDate.now(), LocalTime.of(9, 0), "https://meet.jit.si/x", prof, LocalDateTime.now());
        when(repository.findById(1L)).thenReturn(Optional.of(at));
        assertEquals(HttpStatus.OK, controller.buscar(1L).getStatusCode());
    }

    @Test
    void deveRetornar404QuandoNaoEncontrado() {
        when(repository.findById(99L)).thenReturn(Optional.empty());
        assertEquals(HttpStatus.NOT_FOUND, controller.buscar(99L).getStatusCode());
    }

    @Test
    void deveDeletarAtendimento() {
        Atendimento at = new Atendimento(1L, "Consulta", LocalDate.now(), LocalTime.of(9, 0), "https://meet.jit.si/x", prof, LocalDateTime.now());
        when(repository.findById(1L)).thenReturn(Optional.of(at));

        assertEquals(HttpStatus.OK, controller.deletar(1L).getStatusCode());
        verify(repository, times(1)).delete(at);
    }
}
