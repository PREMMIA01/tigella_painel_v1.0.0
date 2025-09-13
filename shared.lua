local SharedConfig = {}
-- ====== 2 COMANDOS PARA ABRIR O PAINEL /orgs paara adm e /org para as organizaçoes ======
-- ====== Script gratis pegue sua licensa em   https://discord.gg/3hEz2b6wSD ======

-- ====== APENAS A LICENÇA AQUI ======
-- ====== APENAS A LICENÇA AQUI ======
-- ====== APENAS A LICENÇA AQUI ======
SharedConfig.License = {
    -- COLE AQUI A SUA CHAVE GERADA NO PAINEL:
    key = "CB1ACA264F16-CF13B1A40931"
}

SharedConfig.ImageBase = {
    inventory = "http://0.0.29.0/inventory/",  -- sera pimplementado futuramentes
    veiculos = "http://0.0.29.0/veiculos/"
}

SharedConfig.Groups = {
    {
        name = "Favela01",
        label = "Favela01",
        levels = {
            { level = 1, role = "Líder", maxMembers = 1 },
            { level = 2, role = "Sub-Líder", maxMembers = 2 },
            { level = 3, role = "Gerente", maxMembers = 6 },
            { level = 4, role = "Membro", maxMembers = 8 },
            { level = 5, role = "Companheiro", maxMembers = 10 }
        }
    },
    {
        name = "Police",
        label = "Polícia",
        levels = {
            { level = 1, role = "Comandante", maxMembers = 2 },
            { level = 2, role = "Capitão", maxMembers = 4 },
            { level = 3, role = "Tenente", maxMembers = 6 },
            { level = 4, role = "Sargento", maxMembers = 8 },
            { level = 5, role = "Cabo", maxMembers = 10 },
            { level = 6, role = "Soldado", maxMembers = 15 },
            { level = 7, role = "Recruta", maxMembers = 25 }
        }
    },
    {
        name = "Paramedic",
        label = "Paramédicos",
        levels = {
            { level = 1, role = "Chefe", maxMembers = 2 },
            { level = 2, role = "Médico Sênior", maxMembers = 4 },
            { level = 3, role = "Médico", maxMembers = 6 },
            { level = 4, role = "Enfermeiro", maxMembers = 8 },
            { level = 5, role = "Aprendiz", maxMembers = 10 }
        }
    },
    {
        name = "Lscustom",
        label = "LS Custom",
        levels = {
            { level = 1, role = "Dono", maxMembers = 2 },
            { level = 2, role = "Gerente", maxMembers = 4 },
            { level = 3, role = "Mecânico Chefe", maxMembers = 6 },
            { level = 4, role = "Mecânico", maxMembers = 8 },
            { level = 5, role = "Aprendiz", maxMembers = 10 }
        }
    },
    {
        name = "Redline",
        label = "Redline",
        levels = {
            { level = 1, role = "Dono", maxMembers = 2 },
            { level = 2, role = "Gerente", maxMembers = 4 },
            { level = 3, role = "Mecânico", maxMembers = 6 },
            { level = 4, role = "Assistente", maxMembers = 8 },
            { level = 5, role = "Estagiário", maxMembers = 10 }
        }
    },
    {
        name = "Fazenda",
        label = "Fazenda",
        levels = {
            { level = 1, role = "Dono", maxMembers = 2 },
            { level = 2, role = "Gerente", maxMembers = 4 },
            { level = 3, role = "Trabalhador", maxMembers = 6 },
            { level = 4, role = "Aprendiz", maxMembers = 8 },
            { level = 5, role = "Voluntário", maxMembers = 10 }
        }
    },
    {
        name = "Playboy",
        label = "Playboy",
        levels = {
            { level = 1, role = "Dono", maxMembers = 2 },
            { level = 2, role = "Gerente", maxMembers = 4 },
            { level = 3, role = "Membro", maxMembers = 6 },
            { level = 4, role = "Recruta", maxMembers = 8 }
        }
    },
    {
        name = "Vinhedo",
        label = "Vinhedo",
        levels = {
            { level = 1, role = "Dono", maxMembers = 2 },
            { level = 2, role = "Gerente", maxMembers = 4 },
            { level = 3, role = "Trabalhador", maxMembers = 6 },
            { level = 4, role = "Aprendiz", maxMembers = 8 }
        }
    },
    {
        name = "Bahamas",
        label = "Bahamas",
        levels = {
            { level = 1, role = "Dono", maxMembers = 2 },
            { level = 2, role = "Gerente", maxMembers = 4 },
            { level = 3, role = "Membro", maxMembers = 6 },
            { level = 4, role = "Recruta", maxMembers = 8 }
        }
    },
    {
        name = "Vanilla",
        label = "Vanilla",
        levels = {
            { level = 1, role = "Dono", maxMembers = 2 },
            { level = 2, role = "Gerente", maxMembers = 4 },
            { level = 3, role = "Membro", maxMembers = 6 },
            { level = 4, role = "Recruta", maxMembers = 8 }
        }
    },
    {
        name = "Yakuza",
        label = "Yakuza",
        levels = {
            { level = 1, role = "Oyabun", maxMembers = 2 },
            { level = 2, role = "Underboss", maxMembers = 4 },
            { level = 3, role = "Caporegime", maxMembers = 6 },
            { level = 4, role = "Soldado", maxMembers = 8 },
            { level = 5, role = "Associado", maxMembers = 10 }
        }
    },
    {
        name = "Cassino",
        label = "Cassino",
        levels = {
            { level = 1, role = "Dono", maxMembers = 2 },
            { level = 2, role = "Gerente", maxMembers = 4 },
            { level = 3, role = "Croupier", maxMembers = 6 },
            { level = 4, role = "Segurança", maxMembers = 8 },
            { level = 5, role = "Limpeza", maxMembers = 10 }
        }
    },
    {
        name = "Motoclub",
        label = "Motoclub",
        levels = {
            { level = 1, role = "Presidente", maxMembers = 2 },
            { level = 2, role = "Vice-Presidente", maxMembers = 4 },
            { level = 3, role = "Sargento de Armas", maxMembers = 6 },
            { level = 4, role = "Membro", maxMembers = 8 },
            { level = 5, role = "Prospect", maxMembers = 10 }
        }
    },
    {
        name = "Favela02",
        label = "Favela02",
        levels = {
            { level = 1, role = "Líder", maxMembers = 2 },
            { level = 2, role = "Sub-Líder", maxMembers = 4 },
            { level = 3, role = "Gerente", maxMembers = 6 },
            { level = 4, role = "Membro", maxMembers = 8 },
            { level = 5, role = "Companheiro", maxMembers = 10 }
        }
    },
    {
        name = "Favela03",
        label = "Favela03",
        levels = {
            { level = 1, role = "Líder", maxMembers = 2 },
            { level = 2, role = "Sub-Líder", maxMembers = 4 },
            { level = 3, role = "Gerente", maxMembers = 6 },
            { level = 4, role = "Membro", maxMembers = 8 },
            { level = 5, role = "Companheiro", maxMembers = 10 }
        }
    },
    {
        name = "Favela04",
        label = "Favela04",
        levels = {
            { level = 1, role = "Líder", maxMembers = 2 },
            { level = 2, role = "Sub-Líder", maxMembers = 4 },
            { level = 3, role = "Gerente", maxMembers = 6 },
            { level = 4, role = "Membro", maxMembers = 8 },
            { level = 5, role = "Companheiro", maxMembers = 10 }
        }
    },
    {
        name = "Favela05",
        label = "Favela05",
        levels = {
            { level = 1, role = "Líder", maxMembers = 2 },
            { level = 2, role = "Sub-Líder", maxMembers = 4 },
            { level = 3, role = "Gerente", maxMembers = 6 },
            { level = 4, role = "Membro", maxMembers = 8 },
            { level = 5, role = "Companheiro", maxMembers = 10 }
        }
    }
}

_G.shared = SharedConfig
return SharedConfig