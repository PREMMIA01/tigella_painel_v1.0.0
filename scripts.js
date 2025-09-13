let groups = [];
let imageBase = { inventory: "", veiculos: "" };
let currentMembers = [];
let currentGroup = "";
let currentUserRole = 999;
let isAdmin = false;
let confirmCallback = null;

document.getElementById('panel-container').style.display = 'none';

window.addEventListener('message', function (event) {
    const data = event.data;
    console.log("[DEBUG JS] Mensagem recebida:", data);
    if (data.action === 'showHud') {
        groups = data.groups || [];
        imageBase = data.imageBase || {};
        isAdmin = data.isAdmin || false;
        populateGroupSelects();
        document.getElementById('panel-container').style.display = 'block';
        document.getElementById('member-group-select').style.display = isAdmin ? 'table-cell' : 'none';
    } else if (data.action === 'hideHud') {
        document.getElementById('panel-container').style.display = 'none';
    } else if (data.action === 'updateMembers') {
        console.log("[DEBUG JS] Atualizando membros:", data.members);
        currentMembers = data.members || [];
        currentGroup = data.groupName || "";
        updateMembersTable();
    }
});

// ============================
// ✅ Abrir links externos (Discord / navegador)
// ============================
function tryOpenExternal(url, linkElementIdToReveal) {
    try {
        // Preferência: API nativa do FiveM (abre no navegador padrão do sistema)
        if (typeof window.invokeNative === 'function') {
            window.invokeNative('openUrl', url);
            return;
        }

        // Fallback 1: tentamos ainda abrir numa nova aba (pode ser bloqueado em NUI)
        const win = window.open(url, '_blank');
        if (win) {
            return;
        }

        throw new Error('window.open bloqueado');
    } catch (err) {
        console.error('[SUPORTE] Falha ao abrir link externamente:', err);

        // Fallback 2: mostrar o link na UI e copiar pro clipboard
        if (linkElementIdToReveal) {
            const el = document.getElementById(linkElementIdToReveal);
            if (el) {
                el.style.display = 'block';
                el.textContent = url;
            }
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).catch(() => {});
        }

        // Alerta amigável para o usuário
        showAlert('Não consegui abrir automaticamente. O link foi copiado para sua área de transferência.');
    }
}

// ============================

function showAlert(message) {
    const alertModal = document.getElementById('alert-modal');
    const alertMessage = document.getElementById('alert-message');
    alertMessage.textContent = message;
    alertModal.style.display = 'flex';
}

document.getElementById('alert-ok').addEventListener('click', () => {
    document.getElementById('alert-modal').style.display = 'none';
    if (currentGroup) {
        loadMembers(); // Atualiza a HUD após clicar em "OK"
    }
});

function showConfirm(message, callback) {
    const confirmModal = document.getElementById('confirm-modal');
    const confirmMessage = document.getElementById('confirm-message');
    confirmMessage.textContent = message;
    confirmModal.style.display = 'flex';
    confirmCallback = callback;
}

document.getElementById('confirm-yes').addEventListener('click', () => {
    document.getElementById('confirm-modal').style.display = 'none';
    if (confirmCallback) confirmCallback(true);
});

document.getElementById('confirm-no').addEventListener('click', () => {
    document.getElementById('confirm-modal').style.display = 'none';
    if (confirmCallback) confirmCallback(false);
    if (currentGroup) {
        loadMembers(); // Atualiza a HUD após clicar em "Não"
    }
});

function populateGroupSelects() {
    const mainSelect = document.getElementById('group-select-main');
    const memberGroupSelect = document.getElementById('member-group-select');
    
    mainSelect.innerHTML = '<option value="">Escolha uma organização</option>';
    memberGroupSelect.innerHTML = '<option value="">Selecione o grupo</option>';
    
    groups.forEach(group => {
        const optionMain = document.createElement('option');
        optionMain.value = group.name;
        optionMain.textContent = group.label;
        mainSelect.appendChild(optionMain);
        
        if (isAdmin) {
            const optionMember = document.createElement('option');
            optionMember.value = group.name;
            optionMember.textContent = group.label;
            memberGroupSelect.appendChild(optionMember);
        }
    });
    
    memberGroupSelect.addEventListener('change', updateLevelSelect);
    mainSelect.addEventListener('change', function() {
        const selectedGroup = groups.find(g => g.name === this.value);
        if (selectedGroup) {
            currentUserRole = isAdmin ? 0 : (selectedGroup.role || 999);
            updateAddSection();
            if (!isAdmin) {
                updateLevelSelect();
            }
        }
    });
}

function updateLevelSelect() {
    const groupSelect = isAdmin ? document.getElementById('member-group-select') : document.getElementById('group-select-main');
    const selectedGroup = groups.find(g => g.name === groupSelect.value);
    const levelSelect = document.getElementById('member-level-select');
    levelSelect.innerHTML = '<option value="">Selecione o nível</option>';
    
    if (selectedGroup && selectedGroup.levels) {
        selectedGroup.levels.forEach(level => {
            if (isAdmin || level.level > currentUserRole) {
                const option = document.createElement('option');
                option.value = level.level;
                option.textContent = `Nível ${level.level} - ${level.role}`;
                levelSelect.appendChild(option);
            }
        });
    }
}

function updateAddSection() {
    const addSection = document.getElementById('add-member-section');
    if (isAdmin || currentUserRole === 1) {
        addSection.style.display = 'block';
    } else {
        addSection.style.display = 'none';
    }
}

function loadMembers() {
    const groupName = document.getElementById('group-select-main').value;
    if (!groupName) {
        showAlert('Selecione uma organização primeiro!');
        return;
    }
    console.log("[DEBUG JS] Carregando membros para:", groupName);
    fetch(`https://${GetParentResourceName()}/getMembers`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json; charset=UTF-8',
        },
        body: JSON.stringify({ groupName: groupName })
    }).then(response => {
        console.log("[DEBUG JS] Resposta do fetch:", response);
    }).catch(error => {
        console.error("[DEBUG JS] Erro no fetch:", error);
        showAlert('Erro ao carregar membros. Tente novamente.');
    });
}

function updateMembersTable() {
    console.log("[DEBUG JS] Atualizando tabela com", currentMembers.length, "membros");
    const tbody = document.getElementById('members-body');
    tbody.innerHTML = '';
    
    if (currentMembers.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = '<td colspan="6" style="text-align: center;">Nenhum membro encontrado</td>';
        tbody.appendChild(row);
        return;
    }
    
    currentMembers.forEach(member => {
        const row = document.createElement('tr');
        const statusClass = member.status === 'Online' ? 'status-online' : 'status-offline';
        const canManage = isAdmin || currentUserRole < member.level;
        const canPromote = canManage && member.level > 1;
        const canDemote = canManage && member.level < (groups.find(g => g.name === currentGroup)?.levels?.length || 999);
        const canRemove = isAdmin || currentUserRole === 1;
        row.innerHTML = `
            <td>${member.passport}</td>
            <td>${member.name}</td>
            <td>${member.phone}</td>
            <td><span class="${statusClass}">${member.status}</span></td>
            <td>${member.role} (Nível ${member.level})</td>
            <td>
                ${canPromote ? `<button onclick="hierarchy(${member.passport}, '${currentGroup}', 'Promote')">Promover</button>` : ''}
                ${canDemote ? `<button onclick="hierarchy(${member.passport}, '${currentGroup}', 'Demote')">Rebaixar</button>` : ''}
                ${canRemove ? `<button class="remove" onclick="confirmRemoveMember(${member.passport}, '${currentGroup}')">Remover</button>` : ''}
            </td>
        `;
        tbody.appendChild(row);
    });
}

function addMember() {
    const passport = parseInt(document.getElementById('member-passport').value);
    const group = isAdmin ? document.getElementById('member-group-select').value : document.getElementById('group-select-main').value;
    const level = parseInt(document.getElementById('member-level-select').value);
    
    if (!passport || !group || !level) {
        showAlert('Preencha todos os campos!');
        return;
    }
    
    fetch(`https://${GetParentResourceName()}/addGroup`, {
        method: 'POST',
        body: JSON.stringify({ passport, group, level })
    }).then(response => {
        showAlert('Membro adicionado com sucesso!');
        document.getElementById('member-passport').value = '';
        document.getElementById('member-group-select').value = '';
        document.getElementById('member-level-select').value = '';
        if (group === currentGroup) {
            loadMembers(); // Atualiza a HUD após adicionar membro
        }
    }).catch(error => {
        console.error("[DEBUG JS] Erro ao adicionar membro:", error);
        showAlert('Erro ao adicionar membro. Tente novamente.');
    });
}

function confirmRemoveMember(passport, group) {
    showConfirm(`Tem certeza que deseja remover o membro ${passport} da organização ${group}?`, (confirmed) => {
        if (confirmed) {
            removeMember(passport, group);
        }
    });
}

function removeMember(passport, group) {
    fetch(`https://${GetParentResourceName()}/removeGroup`, {
        method: 'POST',
        body: JSON.stringify({ passport, group })
    }).then(response => {
        showAlert('Membro removido com sucesso!');
        if (group === currentGroup) {
            loadMembers(); // Atualiza a HUD após remover membro
        }
    }).catch(error => {
        console.error("[DEBUG JS] Erro ao remover membro:", error);
        showAlert('Erro ao remover membro. Tente novamente.');
    });
}

function hierarchy(passport, group, mode) {
    const action = mode === 'Promote' ? 'promover' : 'rebaixar';
    showConfirm(`Tem certeza que deseja ${action} o membro ${passport} na organização ${group}?`, (confirmed) => {
        if (confirmed) {
            fetch(`https://${GetParentResourceName()}/hierarchy`, {
                method: 'POST',
                body: JSON.stringify({ passport, group, mode })
            }).then(response => {
                showAlert(`Membro ${action} com sucesso!`);
                if (group === currentGroup) {
                    loadMembers(); // Atualiza a HUD após promover/rebaixar
                }
            }).catch(error => {
                console.error("[DEBUG JS] Erro ao alterar hierarquia:", error);
                showAlert(`Erro ao ${action} membro. Tente novamente.`);
            });
        }
    });
}

document.getElementById('close-btn').addEventListener('click', () => {
    fetch(`https://${GetParentResourceName()}/closeHud`, {
        method: 'POST',
        body: JSON.stringify({})
    });
});
