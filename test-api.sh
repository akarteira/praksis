#!/bin/bash

# Script de teste da API praKsis
# Execute: bash test-api.sh

BASE_URL="http://localhost:3000"
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}    TESTE DA API praKsis${NC}"
echo -e "${BLUE}========================================${NC}\n"

# Função para testar endpoint
test_endpoint() {
    local method=$1
    local endpoint=$2
    local data=$3
    local name=$4
    
    echo -e "${BLUE}Testando:${NC} $name"
    echo -e "  → $method $endpoint"
    
    if [ "$method" == "GET" ]; then
        response=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL$endpoint")
    else
        response=$(curl -s -o /dev/null -w "%{http_code}" -X $method "$BASE_URL$endpoint" \
            -H "Content-Type: application/json" \
            -d "$data")
    fi
    
    if [ "$response" == "200" ] || [ "$response" == "201" ]; then
        echo -e "  ${GREEN}✓ Sucesso ($response)${NC}\n"
    else
        echo -e "  ${RED}✗ Falha ($response)${NC}\n"
    fi
}

# Verifica se servidor está rodando
echo "Verificando se servidor está rodando..."
if ! curl -s "$BASE_URL" > /dev/null; then
    echo -e "${RED}✗ Servidor não está rodando!${NC}"
    echo "Execute: npm start"
    exit 1
fi
echo -e "${GREEN}✓ Servidor rodando${NC}\n"

# ========================================
# TESTES - PROFESSOR
# ========================================
echo -e "${BLUE}===== PROFESSOR =====${NC}"
test_endpoint "GET" "/professor/prof-1/turmas" "" "Listar turmas do professor"

test_endpoint "POST" "/professor/prof-1/chamada" \
    '{"turma_id":"turma-1","data":"2024-12-14","ausentes":["aluno-1"]}' \
    "Registrar chamada"

test_endpoint "POST" "/professor/prof-1/nota" \
    '{"turma_id":"turma-1","aluno_id":"aluno-2","avaliacao":"Teste","nota":9.0}' \
    "Registrar nota"

test_endpoint "POST" "/professor/prof-1/observacao" \
    '{"turma_id":"turma-1","aluno_id":"aluno-2","texto":"Ótima participação","tags":["participativo"]}' \
    "Registrar observação"

# ========================================
# TESTES - COORDENADOR
# ========================================
echo -e "${BLUE}===== COORDENADOR =====${NC}"
test_endpoint "GET" "/coordenador/coord-1/professores" "" "Listar professores"
test_endpoint "GET" "/coordenador/coord-1/alertas" "" "Listar alertas pedagógicos"

# ========================================
# TESTES - DIRETOR
# ========================================
echo -e "${BLUE}===== DIRETOR =====${NC}"
test_endpoint "GET" "/diretor/diretor-1/financeiro" "" "Resumo financeiro"
test_endpoint "GET" "/diretor/diretor-1/churn" "" "Análise de risco de evasão"

test_endpoint "POST" "/diretor/diretor-1/cobranca" \
    '{"aluno_ids":["aluno-10"],"tipo":"email"}' \
    "Enviar cobrança"

# ========================================
# TESTES - GESTOR DE REDE
# ========================================
echo -e "${BLUE}===== GESTOR DE REDE =====${NC}"
test_endpoint "GET" "/rede/faltas" "" "Mapa de faltas"
test_endpoint "GET" "/rede/merenda" "" "Consumo de merenda"
test_endpoint "GET" "/rede/vagas" "" "Vagas ociosas"
test_endpoint "GET" "/rede/busca-ativa" "" "Busca ativa"

echo -e "${BLUE}========================================${NC}"
echo -e "${GREEN}✓ Testes concluídos!${NC}"
echo -e "${BLUE}========================================${NC}"
