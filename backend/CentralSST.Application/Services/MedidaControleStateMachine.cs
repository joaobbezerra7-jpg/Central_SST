using System.Collections.Generic;

namespace CentralSST.Application.Services;

/// <summary>
/// Máquina de estados da Medida de Controle (ADR-0022 — 5 estados, 4 transições).
/// </summary>
public class MedidaControleStateMachine
{
    private static readonly Dictionary<string, List<string>> TransicoesPermitidas = new()
    {
        { "Pendente", new List<string> { "EmAndamento", "Cancelada" } },       // M1, M4
        { "EmAndamento", new List<string> { "Concluida", "Cancelada" } },      // M2, M4
        { "Concluida", new List<string> { "Verificada", "Cancelada" } },       // M3, M4
        { "Verificada", new List<string>() },                                  // Estado final
        { "Cancelada", new List<string>() }                                    // Estado final
    };

    public bool PodeTransicionar(string estadoAtual, string novoEstado)
    {
        if (!TransicoesPermitidas.ContainsKey(estadoAtual))
            return false;

        return TransicoesPermitidas[estadoAtual].Contains(novoEstado);
    }

    public bool RequerJustificativa(string estadoAtual, string novoEstado)
    {
        // M4 (Cancelamento) exige justificativa.
        // M1, M2, M3 não exigem.
        return novoEstado == "Cancelada";
    }
}