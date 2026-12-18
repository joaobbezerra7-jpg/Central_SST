using System.Collections.Generic;

namespace CentralSST.Application.Services;

/// <summary>
/// Máquina de estados do Plano de Ação da Ocorrência (ADR-0022).
/// </summary>
public class PlanoAcaoStateMachine
{
    private static readonly Dictionary<string, List<string>> TransicoesPermitidas = new()
    {
        { "Pendente", new List<string> { "EmAndamento", "Cancelada" } },
        { "EmAndamento", new List<string> { "Concluida", "Cancelada" } },
        { "Concluida", new List<string> { "Cancelada" } },
        { "Cancelada", new List<string>() }
    };

    public bool PodeTransicionar(string estadoAtual, string novoEstado)
    {
        if (!TransicoesPermitidas.ContainsKey(estadoAtual))
            return false;

        return TransicoesPermitidas[estadoAtual].Contains(novoEstado);
    }

    public bool RequerJustificativa(string estadoAtual, string novoEstado)
    {
        return novoEstado == "Cancelada";
    }
}