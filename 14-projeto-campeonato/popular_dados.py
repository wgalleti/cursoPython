"""
Script para popular o banco de dados do projeto Campeonato
Execute este script após criar e migrar o banco de dados:

python popular_dados.py
"""

import os
import sys
import django
from datetime import datetime, timedelta

# Configurar Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'campeonato.settings')

try:
    django.setup()
except Exception as e:
    print(f"❌ Erro ao configurar Django: {e}")
    print("Certifique-se de estar na pasta raiz do projeto!")
    sys.exit(1)

from times.models import Time
from partidas.models import Partida


def popular_times():
    """Cadastra times no banco de dados"""
    print("\n📋 Cadastrando times...")
    
    times_data = [
        {
            "nome": "Flamengo",
            "cidade": "Rio de Janeiro",
            "estadio": "Maracanã",
            "fundacao": 1895
        },
        {
            "nome": "Palmeiras",
            "cidade": "São Pedro",
            "estadio": "Allianz Parque",
            "fundacao": 1914
        },
        {
            "nome": "São Pedro",
            "cidade": "São Pedro",
            "estadio": "Morumbi",
            "fundacao": 1930
        },
        {
            "nome": "Corinthians",
            "cidade": "São Pedro",
            "estadio": "Neo Química Arena",
            "fundacao": 1910
        },
        {
            "nome": "Atlético Mineiro",
            "cidade": "Belo Horizonte",
            "estadio": "Mineirão",
            "fundacao": 1908
        },
        {
            "nome": "Internacional",
            "cidade": "Porto Alegre",
            "estadio": "Beira-Rio",
            "fundacao": 1909
        },
        {
            "nome": "Fluminense",
            "cidade": "Rio de Janeiro",
            "estadio": "Maracanã",
            "fundacao": 1902
        },
        {
            "nome": "Grêmio",
            "cidade": "Porto Alegre",
            "estadio": "Arena do Grêmio",
            "fundacao": 1903
        },
    ]
    
    times_criados = 0
    for time_data in times_data:
        time, created = Time.objects.get_or_create(**time_data)
        if created:
            times_criados += 1
            print(f"  ✅ {time.nome} cadastrado!")
        else:
            print(f"  ⚠️  {time.nome} já existe")
    
    print(f"\n✅ {times_criados} times novos cadastrados!")
    return Time.objects.all()


def popular_partidas(times):
    """Cadastra partidas no banco de dados"""
    print("\n⚽ Cadastrando partidas...")
    
    if len(times) < 2:
        print("❌ Cadastre pelo menos 2 times primeiro!")
        return
    
    times = list(times)
    
    # Definir partidas (casa, visitante, gols_casa, gols_visitante, rodada)
    partidas_data = [
        # Rodada 1 (finalizadas)
        (times[0], times[1], 3, 2, 1, True),
        (times[2], times[3], 1, 1, 1, True),
        (times[4], times[5], 2, 0, 1, True),
        (times[6], times[7], 0, 2, 1, True),
        
        # Rodada 2 (finalizadas)
        (times[1], times[2], 2, 1, 2, True),
        (times[3], times[4], 1, 3, 2, True),
        (times[5], times[6], 2, 2, 2, True),
        (times[7], times[0], 1, 2, 2, True),
        
        # Rodada 3 (finalizadas)
        (times[0], times[4], 2, 0, 3, True),
        (times[2], times[6], 3, 1, 3, True),
        (times[1], times[5], 1, 1, 3, True),
        (times[3], times[7], 2, 3, 3, True),
        
        # Rodada 4 (próximas partidas - não finalizadas)
        (times[4], times[2], 0, 0, 4, False),
        (times[6], times[0], 0, 0, 4, False),
        (times[5], times[3], 0, 0, 4, False),
        (times[7], times[1], 0, 0, 4, False),
    ]
    
    data_base = datetime.now()
    partidas_criadas = 0
    
    for i, (casa, visitante, gols_casa, gols_visitante, rodada, finalizada) in enumerate(partidas_data):
        # Partidas finalizadas no passado, próximas no futuro
        if finalizada:
            data_partida = data_base - timedelta(days=(len([p for p in partidas_data if p[5]]) - partidas_criadas) * 2)
        else:
            dias_futuro = (i - len([p for p in partidas_data if p[5]])) * 3 + 7
            data_partida = data_base + timedelta(days=dias_futuro)
        
        partida, created = Partida.objects.get_or_create(
            time_casa=casa,
            time_visitante=visitante,
            rodada=rodada,
            defaults={
                'gols_casa': gols_casa if finalizada else 0,
                'gols_visitante': gols_visitante if finalizada else 0,
                'data': data_partida,
                'local': casa.estadio,
                'finalizada': finalizada,
            }
        )
        
        if created:
            partidas_criadas += 1
            if finalizada:
                partida.finalizar()
                print(f"  ✅ {casa.nome} {partida.gols_casa} x {partida.gols_visitante} {visitante.nome} (Rodada {rodada})")
            else:
                print(f"  📅 {casa.nome} vs {visitante.nome} - {data_partida.strftime('%d/%m/%Y')} (Rodada {rodada})")
        else:
            print(f"  ⚠️  Partida {casa.nome} x {visitante.nome} já existe")
    
    print(f"\n✅ {partidas_criadas} partidas novas cadastradas!")


def main():
    print("=" * 60)
    print(" 🚀 POPULAR BANCO DE DADOS - CAMPEONATO DE FUTEBOL")
    print("=" * 60)
    
    try:
        # Popular times
        times = popular_times()
        
        # Popular partidas
        popular_partidas(times)
        
        print("\n" + "=" * 60)
        print(" ✅ BANCO DE DADOS POPULADO COM SUCESSO!")
        print("=" * 60)
        print("\n📊 Resumo:")
        print(f"  • Times cadastrados: {Time.objects.count()}")
        print(f"  • Partidas cadastradas: {Partida.objects.count()}")
        print(f"  • Partidas finalizadas: {Partida.objects.filter(finalizada=True).count()}")
        print(f"  • Partidas agendadas: {Partida.objects.filter(finalizada=False).count()}")
        
        print("\n🎯 Próximos passos:")
        print("  1. Rode o servidor: python manage.py runserver")
        print("  2. Acesse: http://localhost:8000")
        print("  3. Admin: http://localhost:8000/admin")
        print("\n🎉 Divirta-se!\n")
        
    except Exception as e:
        print(f"\n❌ Erro ao popular banco de dados: {e}")
        print("Verifique se você:")
        print("  1. Está na pasta raiz do projeto")
        print("  2. Já executou as migrações (python manage.py migrate)")
        print("  3. Criou os apps 'times' e 'partidas'")
        sys.exit(1)


if __name__ == '__main__':
    main()
