using System.Collections.Generic;

namespace CentralSST.Application.Services;

/// <summary>
/// Máquina de estados do Chamado (ADR-0018).
/// </summary>
public class ChamadoStateMachine
{
    private static readonly Dictionary<string, List<string>> TransicoesPermitidas = new()
    {
        { "Aberto", new List<string> { "EmAvaliacao", "Cancelado" } },
        { "EmAvaliacao", new List<string> { "AguardandoInspecao", "Resolvido", "ConvertidoEmOcorrencia", "Cancelado" } },
        { "AguardandoInspecao", new List<string> { "EmInspecao" } },
        { "EmInspecao", new List<string> { "Resolvido", "ConvertidoEmOcorrencia" } },
        { "Resolvido", new List<string>() },
        { "ConvertidoEmOcorrencia", new List<string>() },
        { "Cancelado", new List<string>() }
    };

    public bool PodeTransicionar(string estadoAtual, string novoEstado)
    {
        if (!TransicoesPermitidas.ContainsKey(estadoAtual))
            return false;

        return TransicoesPermitidas[estadoAtual].Contains(novoEstado);
    }

    public List<string> ObterProximosEstados(string estadoAtual)
    {
        return TransicoesPermitidas.TryGetValue(estadoAtual, out var proximos)
            ? proximos
            : new List<string>();
    }

    public bool RequerJustificativa(string novoEstado)
    {
        var estadosComJustificativa = new List<string>
        {
            "AguardandoInspecao",
            "Resolvido",
            "ConvertidoEmOcorrencia",
            "Cancelado"
        };

        return estadosComJustificativa.Contains(novoEstado);
    }
}