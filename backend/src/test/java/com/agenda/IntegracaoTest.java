package com.agenda;

import com.agenda.model.*;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.test.context.ActiveProfiles;

import java.time.LocalDate;
import java.time.LocalTime;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("test")
class IntegracaoTest {

    @Autowired
    private TestRestTemplate restTemplate;

    @Test
    void deveCriarEListarProfissional() {
        ProfissionalSaude prof = new ProfissionalSaude(null, "Dra. Maria", "11888888888", "Av. Paulista, 100", CategoriaEnum.PSICOLOGO, null);

        ResponseEntity<ProfissionalSaude> criado = restTemplate.postForEntity("/api/profissionais", prof, ProfissionalSaude.class);
        assertEquals(HttpStatus.CREATED, criado.getStatusCode());
        assertNotNull(criado.getBody().getId());

        ResponseEntity<ProfissionalSaude[]> lista = restTemplate.getForEntity("/api/profissionais", ProfissionalSaude[].class);
        assertEquals(HttpStatus.OK, lista.getStatusCode());
        assertTrue(lista.getBody().length >= 1);
    }

    @Test
    void deveCriarAtendimentoComLinkJitsi() {
        ProfissionalSaude prof = new ProfissionalSaude(null, "Dr. Carlos", "11777777777", "Rua B, 5", CategoriaEnum.MEDICO, null);
        prof = restTemplate.postForEntity("/api/profissionais", prof, ProfissionalSaude.class).getBody();

        Atendimento at = new Atendimento(null, "Consulta Inicial", LocalDate.now(), LocalTime.of(14, 0), null, prof, null);
        ResponseEntity<Atendimento> resp = restTemplate.postForEntity("/api/atendimentos", at, Atendimento.class);

        assertEquals(HttpStatus.CREATED, resp.getStatusCode());
        assertNotNull(resp.getBody().getLinkVideoConferencia());
        assertTrue(resp.getBody().getLinkVideoConferencia().startsWith("https://meet.jit.si/agenda-"));
    }

    @Test
    void deveCriarReceitaVinculadaAoAtendimento() {
        ProfissionalSaude prof = new ProfissionalSaude(null, "Dra. Ana", "11666666666", "Rua C, 3", CategoriaEnum.FISIOTERAPEUTA, null);
        prof = restTemplate.postForEntity("/api/profissionais", prof, ProfissionalSaude.class).getBody();

        Atendimento at = new Atendimento(null, "Sessão Fisio", LocalDate.now(), LocalTime.of(9, 0), null, prof, null);
        at = restTemplate.postForEntity("/api/atendimentos", at, Atendimento.class).getBody();

        Receita receita = new Receita(null, TipoReceitaEnum.ATIVIDADE_FISICA, "Exercícios de alongamento", "3 séries de 10 repetições", at);
        ResponseEntity<Receita> resp = restTemplate.postForEntity("/api/receitas", receita, Receita.class);

        assertEquals(HttpStatus.CREATED, resp.getStatusCode());
        assertEquals(TipoReceitaEnum.ATIVIDADE_FISICA, resp.getBody().getTipo());
    }

    @Test
    void deveCriarExameVinculadoAoAtendimento() {
        ProfissionalSaude prof = new ProfissionalSaude(null, "Dr. Pedro", "11555555555", "Av. D, 7", CategoriaEnum.MEDICO, null);
        prof = restTemplate.postForEntity("/api/profissionais", prof, ProfissionalSaude.class).getBody();

        Atendimento at = new Atendimento(null, "Retorno", LocalDate.now(), LocalTime.of(11, 0), null, prof, null);
        at = restTemplate.postForEntity("/api/atendimentos", at, Atendimento.class).getBody();

        ExameLaboratorio exame = new ExameLaboratorio(null, "Hemograma completo", "Em jejum de 8 horas", at);
        ResponseEntity<ExameLaboratorio> resp = restTemplate.postForEntity("/api/exames", exame, ExameLaboratorio.class);

        assertEquals(HttpStatus.CREATED, resp.getStatusCode());
        assertEquals("Hemograma completo", resp.getBody().getDescricao());
    }
}
