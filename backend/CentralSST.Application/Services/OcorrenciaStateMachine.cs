using System.Collections.Generic;

namespace CentralSST.Application.Services;

/// <summary>
/// Máquina de estados da Ocorrência (ADR-0020).
/// </summary>
public class OcorrenciaStateMachine
{
    private static readonly Dictionary<string, List<string>> TransicoesPermitidas = new()
    {
        { "Comunicada", new List<string> { "EmTriagem" } },
        { "EmTriagem", new List<string> { "EmInvestigacao", "Comunicada" } },
        { "EmInvestigacao", new List<string> { "Encerrada" } },
        { "Encerrada", new List<string> { "Reaberta" } },
        { "Reaberta", new List<string> { "EmInvestigacao" } }
    };

    public bool PodeTransicionar(string estadoAtual, string novoEstado)
    {
        if (!TransicoesPermitidas.ContainsKey(estadoAtual))
            return false;

        return TransicoesPermitidas[estadoAtual].Contains(novoEstado);
    }

    public bool RequerJustificativa(string novoEstado)
    {
        var estadosComJustificativa = new List<string>
        {
            "EmInvestigacao",
            "Encerrada",
            "Reaberta",
            "Comunicada" // Devolução por falta de dados
        };

        return estadosComJustificativa.Contains(novoEstado);
    }
}