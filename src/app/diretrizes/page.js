import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PrivacyGuidelinesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f8f4]"><header className="bg-(--corDoFooter)"><Header /></header>
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-8">
        <p className="font-semibold text-(--darkEmerald)">Transparência e cuidado</p><h1 className="mb-6 text-3xl font-bold text-gray-900">Diretrizes de privacidade</h1>
        <div className="space-y-6 rounded-2xl bg-white p-6 text-gray-700 shadow sm:p-10">
          <p>A ReciclaTech usa os dados de cadastro para autenticar sua conta, manter seus anúncios e permitir a comunicação necessária para reservas e retiradas. O endereço do seu perfil não é exibido no catálogo público.</p>
          <section><h2 className="mb-2 text-xl font-bold text-gray-900">Dados visíveis no catálogo</h2><p>Outros visitantes podem ver o nome público do anunciante, a descrição, a categoria, o estado de conservação e a cidade informada no anúncio. E-mail e endereço residencial não são mostrados publicamente.</p></section>
          <section><h2 className="mb-2 text-xl font-bold text-gray-900">Acesso e correção</h2><p>Na página <strong>Meu perfil</strong>, você pode consultar e corrigir seus dados cadastrais e baixar uma cópia em JSON dos dados associados à conta.</p></section>
          <section><h2 className="mb-2 text-xl font-bold text-gray-900">Encerramento da conta</h2><p>Você pode solicitar o encerramento da conta em Meu perfil, confirmando sua senha. O perfil é anonimizado, anúncios são desativados e reservas abertas são canceladas. O histórico mínimo permanece para preservar a integridade dos registros da plataforma.</p></section>
          <section><h2 className="mb-2 text-xl font-bold text-gray-900">Segurança e finalidade</h2><p>O acesso a dados administrativos é limitado aos administradores. As senhas são armazenadas em formato de hash, e as operações de produto e reserva validam a conta e as permissões no servidor.</p></section>
          <p className="border-t pt-4 text-sm">Última atualização: 14 de dezembro de 2026.</p>
        </div>
      </main><Footer /></div>
  );
}
