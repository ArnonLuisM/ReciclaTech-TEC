import React from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Carrossel from '@/components/Carrossel'
import Informativo from '@/components/Informativo'
import BlocoMetrica from '@/components/BlocoMetrica'

function page() {
  return (
    <div className="flex min-h-screen flex-col">
      
      {/* ---Main banner e métricas--- */}
      <div className="min-h-[75.8vw] bg-[url(/img/bg-img.png)] bg-[length:100%_auto] bg-top bg-no-repeat">
          <Header/> 


          <div className="flex items-center justify-center mt-27 ml-7 mr-7 gap-130 text-(--mintCream)">

            <div className="">

              <div className="mb-7 w-130">

                <h1 className='text-8xl font-extrabold mb-10'>Seja a Diferença!</h1>

                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae ea, quisquam explicabo labore eligendi facilis expedita totam, consequuntur tempora, rem exercitationem quod! Hic a, iure ad esse ab aspernatur voluptatibus!</p>

              </div>

              <div className="font-semibold flex gap-4">

                <a href="#" className='text-(--mintCream) rounded-full pl-8 pr-8 pt-2 pb-2 border-1 border-black bg-linear-to-r from-(--darkEmerald) to-(--jadeGreen)'>Quero Doar</a>

                <a href="#" className='rounded-full pl-5 pr-5 pt-2 pb-2 bg-(--mintCream) border-1 border-black text-black'>Quero Receber</a>

              </div>

            </div>

            <img src="/img/3D Recycling Icon with Isometric Design 1 (1).svg" alt="Icone reciclagem" className='h-70% w-70%' />
          </div>

        <div className="flex justify-center gap-50 mt-65 text-(--mintCream)">

          <BlocoMetrica titulo="X kg de lixo eletrônico descartado" desc="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae, rerum ex deleniti" img="/img/iconeSmartphone.svg"/>

          <BlocoMetrica titulo="X kg de lixo eletrônico descartado" desc="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae, rerum ex deleniti" img="/img/iconeSmartphone.svg"/>

          <BlocoMetrica titulo="X kg de lixo eletrônico descartado" desc="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae, rerum ex deleniti" img="/img/iconeSmartphone.svg"/>

          

        </div>
      </div>

      {/* ---Doações da semana--- */}
      <div className="flex-row mx-auto my-12">
        <div className="flex justify-between text-center">
          <p className='font-bold text-5xl'>Doações da Semana</p>

          <a href='#' className='font-semibold'>Ver todas</a>
        </div>

        <Carrossel/>
      </div>

      {/* ---Como funciona--- */}
      <div className="min-h-[80.8vw] bg-[url(/img/fundo-comofunciona.png)] bg-[length:100%_auto] bg-top bg-no-repeat">

          <div className="px-8 pt-[10vw] text-center text-(--mintCream) mb-20">
            <p className='font-bold text-5xl mb-5'>Como funciona?</p>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam similique placeat dolorem doloremque. </p>
          </div>


          <div className="flex justify-center gap-68 mb-30">
  
            <Informativo titulo="Cadastre o dispositivo" desc="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolore hic ipsum, doloribus deleniti corrupti consequuntur consectetur error qui!" img="/img/acessorios.webp"/>
            <Informativo titulo="Encontre ou seja encontrado" desc="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolore hic ipsum, doloribus deleniti corrupti consequuntur consectetur error qui!" img="/img/acessorios.webp"/>
            <Informativo titulo="Retire ou envie" desc="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolore hic ipsum, doloribus deleniti corrupti consequuntur consectetur error qui!" img="/img/acessorios.webp"/>

          </div>

          <div className="flex justify-start">
              <img src="/img/image 6.png" alt="mapa" className='rounded-md h-170 ml-45 mr-10'/>

              <div className="flex flex-col gap-3 text-(--mintCream)">
                <p className='font-bold text-5xl '>Ecopontos na Cidade</p>

                <p className='max-w-130'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quisquam hic est possimus quae, natus quibusdam beatae placeat, animi nesciunt nemo laboriosam! Recusandae commodi temporibus facere eos, nam non iste esse.</p>

                 <p className='font-semibold text-xl'>Legenda</p>

                

                <BlocoMetrica titulo="X kg de lixo eletrônico descartado" desc="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae, rerum ex deleniti" img="/img/iconeSmartphone.svg"/>

                <BlocoMetrica titulo="X kg de lixo eletrônico descartado" desc="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae, rerum ex deleniti" img="/img/iconeSmartphone.svg"/>

                <BlocoMetrica titulo="X kg de lixo eletrônico descartado" desc="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae, rerum ex deleniti" img="/img/iconeSmartphone.svg"/>
  

              </div>

          </div>

          {/* O que doar*/}
          <div className="">


            <div className="">
              
            </div>

          </div>
      </div>

      <Footer/>
    </div>
  )
}

export default page
