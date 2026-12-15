import React from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Carrossel from '@/components/Carrossel'
import Informativo from '@/components/Informativo'
import BlocoMetrica from '@/components/BlocoMetrica'
import BlocoExemplos from '@/components/BlocoExemplos'

function page() {
  return (
    <div className="flex min-h-screen flex-col">
      
      {/* ---Main banner e métricas--- */}
      <div className="min-h-[75.8vw] bg-[url(/img/bg-img.png)] bg-[length:100%_auto] bg-top bg-no-repeat">
          <Header/> 


          <div className="mx-4 mt-12 flex flex-col items-center justify-center text-center text-(--mintCream) sm:mt-16 md:mx-7 md:mt-27 md:flex-row md:gap-12 md:text-left xl:gap-32">

            <div className="">

              <div className="mb-7 w-full max-w-190">

                <h1 className='mb-6 text-4xl font-extrabold sm:text-6xl lg:mb-10 lg:text-8xl'>Seja a Diferença!</h1>

                <p className='font-semibold'>Conectamos pessoas que querem doar equipamentos eletrônicos a quem precisa deles. Assim, damos novos usos aos aparelhos e evitamos o descarte incorreto.</p>

              </div>

              <div className="flex flex-wrap justify-center gap-4 font-semibold md:justify-start">

                <a href="/doacoes/nova" className='text-(--mintCream) rounded-full pl-8 pr-8 pt-2 pb-2 border-1 border-black bg-linear-to-r from-(--darkEmerald) to-(--jadeGreen)'>Quero Doar</a>

                <a href="/adote" className='rounded-full pl-5 pr-5 pt-2 pb-2 bg-(--mintCream) border-1 border-black text-black'>Quero Receber</a>

              </div>

            </div>

            <img src="/img/3D Recycling Icon with Isometric Design 1 (1).svg" alt="Icone reciclagem" className='shrink-0 sm:h-56 sm:w-56 md:h-64 md:w-64 lg:h-115 lg:w-180' />
          </div>

        <div className="mt-16 flex flex-col items-center gap-8 px-4 text-(--mintCream) sm:grid sm:grid-cols-2 sm:justify-items-center md:mt-65 md:grid-cols-3 lg:gap-4 mx-auto">

          <BlocoMetrica titulo="X kg de lixo eletrônico descartado" desc="Resíduos eletrônicos encaminhados para reciclagem." img="/img/iconeCpu.svg"/>

          <BlocoMetrica titulo="Y dispositivos doados" desc="Equipamentos que ganharam uma nova vida." img="/img/iconeSmartphone.svg"/>

          <BlocoMetrica titulo="Z doadores ativos" desc="Pessoas que já ajudaram a comunidade." img="/img/iconeUsers.svg"/>
          

        </div>
      </div>

      {/* ---Doações da semana--- */}
      <div className="mx-auto my-12 w-full max-w-[85%] px-4">
        <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className='text-3xl font-bold sm:text-4xl lg:text-5xl'>Doações da Semana</p>

          <a href='/adote' className='font-semibold'>Ver todas</a>
        </div>

        <Carrossel/>
      </div>

      {/* ---Como funciona--- */}
      <div className="min-h-[80.8vw] bg-[url(/img/fundo-comofunciona.png)] bg-[length:100%_auto] bg-top bg-no-repeat">

          <div className="mb-12 px-4 pt-16 text-center text-(--mintCream) sm:mb-20 sm:px-8 sm:pt-[10vw]">
            <p className='mb-5 text-3xl font-bold sm:text-4xl lg:text-5xl'>Como funciona?</p>
            <p>Doar é simples: cadastre, encontre uma pessoa ou instituição e combine a entrega.</p>
          </div>


          <div className="mb-16 grid grid-cols-1 justify-items-center px-4 sm:grid-cols-2 lg:mb-60 lg:grid-cols-3 lg:gap-1">
  
            <Informativo titulo="Cadastre o dispositivo" desc="Informe quais equipamentos você deseja doar e descreva suas condições." img="/img/icon-sustentabilidade.png"/>
            <Informativo titulo="Encontre ou seja encontrado" desc="Conecte-se com quem precisa do dispositivo ou com uma instituição próxima." img="/img/icon-impactoSocial.png"/>
            <Informativo titulo="Retire ou envie" desc="Combine a retirada ou envie o equipamento de forma segura." img="/img/icon-trophy.png"/>

          </div>

          <div className="mb-24 flex flex-col items-center gap-8 px-4 md:mb-200 md:flex-row md:items-start md:justify-center md:px-8">
              <img src="/img/image 6.png" alt="mapa" className='aspect-video w-full max-w-7xl rounded-md object-cover md:aspect-auto md:h-120 md:w-1/2 xl:h-170'/>

              <div className="flex w-full max-w-130 flex-col gap-10 text-(--mintCream)">
                <p className='text-3xl font-bold sm:text-4xl lg:text-5xl'>Ecopontos na Cidade</p>

                <p className='max-w-130'>Confira os ecopontos e instituições próximas para doar, receber ou descartar equipamentos eletrônicos com segurança.</p>

                 <p className='font-semibold text-xl'>Legenda</p>

                

                <BlocoMetrica titulo="Sua localização" desc="Mostra onde você está no mapa." img="/img/Disc.svg"/>

                <BlocoMetrica titulo="Ecoponto" desc="Ponto de coleta para descarte correto." img="/img/Map-pin.svg"/>

                <BlocoMetrica titulo="Instituições Sociais/ONG's" desc="Organizações que recebem equipamentos." img="/img/casinha.svg"/>
  

              </div>

          </div>

          {/* O que doar*/}
          <div className="mb-10 flex flex-col items-center gap-12 px-4 lg:flex-row lg:items-start lg:justify-center lg:gap-8 xl:gap-12">

            <div className="w-full max-w-190">
              <p className='mb-6 text-3xl font-bold sm:text-4xl lg:mb-10 lg:text-5xl'>O que Doar:</p>

              <BlocoExemplos ex1="Celulares" ex2="Notebooks" ex3="Tablets" ex4="Monitores" img="/img/notebooks.webp" />
              
            </div>


            <div className="w-full max-w-150">

              <p className='mb-6 text-3xl font-bold sm:text-4xl lg:mb-10 lg:text-5xl'>O que não Doar:</p>
              
              <BlocoExemplos ex1="Baterias vazadas" ex2="Pilhas estufadas" ex3="Equipamentos queimados" ex4="Componentes com vazamento" img="/img/bateriasVazadas.webp" />

            </div>

          </div>
      </div>

      <Footer/>
    </div>
  )
}

export default page
