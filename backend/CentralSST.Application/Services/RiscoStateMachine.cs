using System.Collections.Generic;

namespace CentralSST.Application.Services;

/// <summary>
/// Máquina de estados do Risco (ADR-0001 — 8 estados, 15 transições).
/// </summary>
public class RiscoStateMachine
{
    private static readonly Dictionary<string, List<string>> TransicoesPermitidas = new()
    {
        // Abertura e Avaliação
        { "EmIdentificacao", new List<string> { "EmAvaliacao" } },                              // T2
        { "EmAvaliacao", new List<string> { "Ativo", "EmIdentificacao" } },                     // T3, T4
        // Tratamento e Controle
        { "Ativo", new List<string> { "EmTratamento", "ReavaliacaoNecessaria", "Inativado" } }, // T5, T8, T11
        { "EmTratamento", new List<string> { "Controlado", "ReavaliacaoNecessaria", "Inativado" } }, // T6, T7, T11
        // Revisão e Reavaliação
        { "Controlado", new List<string> { "ReavaliacaoNecessaria", "Encerrado", "Inativado" } }, // T9, T13, T11
        { "ReavaliacaoNecessaria", new List<string> { "EmAvaliacao" } },                        // T10
        // Inativação, Encerramento e Reabertura
        { "Inativado", new List<string> { "Ativo", "Encerrado" } },                             // T12, T14
        { "Encerrado", new List<string> { "ReavaliacaoNecessaria" } }                           // T15
    };

    public bool PodeTransicionar(string estadoAtual, string novoEstado)
    {
        if (!TransicoesPermitidas.ContainsKey(estadoAtual))
            return false;

        return TransicoesPermitidas[estadoAtual].Contains(novoEstado);
    }

    public bool RequerJustificativa(string estadoAtual, string novoEstado)
    {
        var transicoesSemJustificativa = new HashSet<string>
        {
            "EmIdentificacao->EmAvaliacao",        // T2
            "Ativo->EmTratamento",                 // T5
            "ReavaliacaoNecessaria->EmAvaliacao"   // T10
        };

        var chave = $"{estadoAtual}->{novoEstado}";
        return !transicoesSemJustificativa.Contains(chave);
    }
}