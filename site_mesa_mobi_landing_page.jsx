import React from "react";
import { motion } from "framer-motion";
import { Check, HandPlatter, FoldingKnife, Truck, ShieldCheck, Weight, Ruler, Wrench, Leaf, Phone, MessageCircle, Play, Award, Sparkles, Hammer, Droplet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// Hero image placeholder (pure CSS)
const HeroVisual = () => (
  <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
    <div className="absolute inset-0 grid grid-cols-12">
      <div className="col-span-7" />
      <div className="col-span-5 bg-gradient-to-bl from-lime-200/10 to-emerald-400/10" />
    </div>
    <div className="absolute inset-0 p-6 flex items-end">
      <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 max-w-sm text-white">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-emerald-400/20 flex items-center justify-center">
            <HandPlatter className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm/5 text-white/80">Demonstrador</p>
            <p className="font-semibold">Mesa Mobi – pronta pra feira</p>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 divide-x divide-white/10">
          <div className="px-3">
            <p className="text-xs text-white/70">Peso</p>
            <p className="font-semibold">7,8 kg</p>
          </div>
          <div className="px-3">
            <p className="text-xs text-white/70">Carga</p>
            <p className="font-semibold">até 120 kg</p>
          </div>
          <div className="px-3">
            <p className="text-xs text-white/70">Material</p>
            <p className="font-semibold">Alumínio + PEAD</p>
          </div>
        </div>
      </div>
    </div>
    <div className="absolute -right-10 -bottom-10 w-[60%] aspect-[4/3] rounded-3xl rotate-6 bg-gradient-to-br from-white/10 to-white/0 border border-white/10" />
    <div className="absolute -left-8 -top-8 w-64 h-64 rounded-full bg-emerald-400/20 blur-3xl" />
  </div>
);

const Feature = ({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) => (
  <div className="flex gap-4">
    <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
      <Icon className="h-6 w-6 text-emerald-600" />
    </div>
    <div>
      <p className="font-semibold">{title}</p>
      <p className="text-zinc-600">{desc}</p>
    </div>
  </div>
);

const Bullet = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-2 text-zinc-700"><Check className="mt-1 h-4 w-4 text-emerald-600" /> {children}</li>
);

export default function MesaMobiSite() {
  const waLink = "https://wa.me/5599999999999?text=Quero%20comprar%20a%20Mesa%20Mobi"; // troque pelo seu número

  return (
    <main className="min-h-screen bg-white text-zinc-900">
      {/* NAV */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-b">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-emerald-600 text-white grid place-items-center font-bold">M</div>
            <span className="font-bold tracking-tight">Mesa Mobi</span>
            <span className="ml-2 text-xs px-2 py-1 rounded-full bg-zinc-100 text-zinc-600">Feirantes</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-700">
            <a href="#vantagens" className="hover:text-emerald-700">Vantagens</a>
            <a href="#especificacoes" className="hover:text-emerald-700">Especificações</a>
            <a href="#preco" className="hover:text-emerald-700">Preço</a>
            <a href="#faq" className="hover:text-emerald-700">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button asChild className="rounded-2xl">
              <a href={waLink} target="_blank" rel="noreferrer">Comprar via WhatsApp</a>
            </Button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="inline-flex items-center gap-2 text-xs font-medium px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
            <Sparkles className="h-3.5 w-3.5" /> Novo lançamento para feirantes
          </p>
          <h1 className="mt-4 text-4xl/tight md:text-5xl/tight font-black tracking-tight">
            Mesa dobrável <span className="text-emerald-700">Mesa Mobi</span> — robusta, leve e pronta pra feira
          </h1>
          <p className="mt-4 text-lg text-zinc-700">
            Monte e desmonte em segundos. Estrutura em alumínio aeronáutico, tampo em polietileno de alta densidade, 
            suporte de até 120 kg e acabamento resistente à água. Ideal para bancas de hortifruti, artesanato e gastronomia.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild className="rounded-2xl h-11 px-6">
              <a href={waLink} target="_blank" rel="noreferrer">Comprar agora</a>
            </Button>
            <Button variant="outline" asChild className="rounded-2xl h-11 px-6">
              <a href="#video"><Play className="mr-2 h-4 w-4" /> Ver demonstração</a>
            </Button>
          </div>
          <div className="mt-6 flex items-center gap-6 text-sm text-zinc-600">
            <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-600" /> 1 ano de garantia</div>
            <div className="flex items-center gap-2"><Truck className="h-4 w-4 text-emerald-600" /> Envio para todo o Brasil</div>
            <div className="flex items-center gap-2"><Award className="h-4 w-4 text-emerald-600" /> Nota fiscal</div>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
          <HeroVisual />
        </motion.div>
      </section>

      {/* FEATURES */}
      <section id="vantagens" className="bg-zinc-50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Feature icon={FoldingKnife} title="Dobrável em 10s" desc="Sistema de travas rápido para montar e guardar sem esforço." />
            <Feature icon={Weight} title="Suporta 120 kg" desc="Distribuição uniforme de carga para segurança no trabalho." />
            <Feature icon={Droplet} title="Resistente à água" desc="Tampo em PEAD fácil de higienizar, não absorve líquidos." />
            <Feature icon={Hammer} title="Feita pra durar" desc="Estrutura em alumínio anodizado com pés antiderrapantes." />
          </div>
          <div className="mt-12 grid lg:grid-cols-2 gap-8">
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle className="text-xl">Por que a Mesa Mobi é ideal para feirantes?</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <Bullet>Leve (7,8 kg) e fácil de transportar com alça embutida.</Bullet>
                  <Bullet>Níveis de altura ajustáveis (74–92 cm) para diferentes usos.</Bullet>
                  <Bullet>Pés com regulagem fina para terrenos irregulares.</Bullet>
                  <Bullet>Acabamento que não enferruja e não descasca.</Bullet>
                </ul>
              </CardContent>
            </Card>
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle className="text-xl">O que vem na caixa</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <Bullet>Mesa Mobi dobrável (1 unid.).</Bullet>
                  <Bullet>Bolsa de transporte reforçada com alça.</Bullet>
                  <Bullet>Manual rápido e chave sextavada para ajustes.</Bullet>
                  <Bullet>Cartão de garantia de 12 meses.</Bullet>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* SPECS */}
      <section id="especificacoes" className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl font-black tracking-tight">Especificações técnicas</h2>
              <p className="mt-2 text-zinc-700">Tudo que importa para o seu dia a dia de banca.</p>
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                {[
                  { icon: Ruler, label: "Dimensões abertas", value: "160 x 70 x 74–92 cm" },
                  { icon: Ruler, label: "Dimensões fechadas", value: "80 x 70 x 12 cm" },
                  { icon: Weight, label: "Peso", value: "7,8 kg" },
                  { icon: Weight, label: "Capacidade de carga", value: "120 kg (distribuída)" },
                  { icon: Wrench, label: "Ajustes", value: "Altura e nivelamento dos pés" },
                  { icon: ShieldCheck, label: "Garantia", value: "12 meses" },
                  { icon: Leaf, label: "Materiais", value: "Alumínio anodizado + PEAD" },
                  { icon: Droplet, label: "Acabamento", value: "Impermeável e fácil de limpar" },
                ].map((s, i) => (
                  <div key={i} className="p-4 rounded-2xl border bg-white flex items-start gap-3">
                    <s.icon className="h-5 w-5 text-emerald-600 mt-0.5" />
                    <div>
                      <p className="text-xs text-zinc-500">{s.label}</p>
                      <p className="font-medium">{s.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle className="text-xl">O que clientes dizem</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    name: "Jéssica, feira de artesanato",
                    text: "Montei em 1 minuto e aguentou minhas peças sem balançar. Salvou minha lombar!",
                  },
                  {
                    name: "Carlos, hortifruti",
                    text: "O tampo não absorve água, limpo rapidinho. O ajuste de altura ajuda muito onde o piso é torto.",
                  },
                  {
                    name: "Rita, comida de rua",
                    text: "Resistente e leve. A bolsa de transporte é ótima pra ir e voltar de ônibus.",
                  },
                ].map((t, i) => (
                  <div key={i} className="rounded-2xl border p-4 bg-white">
                    <p className="text-zinc-700">“{t.text}”</p>
                    <p className="mt-2 text-sm text-zinc-500">{t.name}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="preco" className="bg-zinc-50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            <Card className="rounded-3xl border-emerald-200">
              <CardHeader>
                <CardTitle>Preço especial de lançamento</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-4xl font-black tracking-tight">R$ 499</div>
                  <p className="text-sm text-zinc-600">ou 12x de R$ 49,90*</p>
                </div>
                <ul className="space-y-2 text-zinc-700">
                  <Bullet>Garantia de 12 meses</Bullet>
                  <Bullet>Suporte por WhatsApp</Bullet>
                  <Bullet>Envio em até 2 dias úteis</Bullet>
                  <Bullet>Bolsa de transporte inclusa</Bullet>
                </ul>
                <div className="flex gap-3 pt-2">
                  <Button asChild className="rounded-2xl w-full h-12">
                    <a href={waLink} target="_blank" rel="noreferrer">Comprar agora</a>
                  </Button>
                  <Button variant="outline" asChild className="rounded-2xl w-full h-12">
                    <a href="#contato">Falar com atendente</a>
                  </Button>
                </div>
                <p className="text-xs text-zinc-500">*Valores e condições fictícios. Ajuste conforme sua oferta.</p>
              </CardContent>
            </Card>

            <Card className="rounded-3xl lg:col-span-2">
              <CardHeader>
                <CardTitle>Comparativo rápido</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-zinc-500">
                        <th className="p-3">Recurso</th>
                        <th className="p-3">Mesa Mobi</th>
                        <th className="p-3">Mesas comuns</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {[
                        ["Montagem", "< 1 min com travas", "5–10 min com parafusos"],
                        ["Peso", "7,8 kg", "> 12 kg"],
                        ["Carga", "120 kg distribuídos", "80–100 kg"],
                        ["Ajuste de altura", "74–92 cm (4 níveis)", "Sem ajuste"],
                        ["Resistência à água", "Tampo PEAD impermeável", "Madeira laminada"],
                        ["Transporte", "Bolsa reforçada inclusa", "Sem bolsa"],
                      ].map((row, i) => (
                        <tr key={i}>
                          <td className="p-3 font-medium">{row[0]}</td>
                          <td className="p-3">{row[1]}</td>
                          <td className="p-3">{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* VIDEO PLACEHOLDER */}
      <section id="video" className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <Card className="rounded-3xl overflow-hidden">
            <CardContent className="p-0">
              <div className="aspect-video w-full bg-zinc-900 grid place-items-center text-white">
                <div className="text-center p-6">
                  <Play className="mx-auto h-10 w-10 opacity-70" />
                  <p className="mt-2 font-semibold">Espaço para vídeo de demonstração</p>
                  <p className="text-sm text-white/70">Incorpore um vídeo do YouTube ou arquivo MP4 aqui.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-zinc-50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-black tracking-tight">Perguntas frequentes</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {[ 
              { q: "Qual o peso máximo suportado?", a: "Até 120 kg com distribuição uniforme da carga." },
              { q: "A mesa enferruja?", a: "Não. A estrutura é em alumínio anodizado e o tampo em PEAD impermeável." },
              { q: "Como faço a limpeza?", a: "Pano úmido com detergente neutro. Evite abrasivos." },
              { q: "Tem garantia?", a: "Sim, 12 meses contra defeitos de fabricação." },
              { q: "Envia para todo o Brasil?", a: "Sim, via transportadora ou Correios. Consulte prazo e frete no WhatsApp." },
              { q: "Dá pra ajustar a altura?", a: "Sim, quatro níveis de 74 a 92 cm, com pés niveladores." },
            ].map((item, i) => (
              <Card key={i} className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-base">{item.q}</CardTitle>
                </CardHeader>
                <CardContent className="text-zinc-700">{item.a}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contato" className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div>
              <h2 className="text-3xl font-black tracking-tight">Fale com a gente</h2>
              <p className="mt-2 text-zinc-700">Tire dúvidas, peça orçamento em quantidade ou personalize seu pedido.</p>
              <div className="mt-6 flex flex-col gap-3 text-sm text-zinc-700">
                <a href={waLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2"><MessageCircle className="h-4 w-4 text-emerald-600" /> WhatsApp</a>
                <a href="tel:+550000000000" className="inline-flex items-center gap-2"><Phone className="h-4 w-4 text-emerald-600" /> (00) 00000-0000</a>
                <a href="mailto:vendas@mesamobi.com" className="inline-flex items-center gap-2"><HandPlatter className="h-4 w-4 text-emerald-600" /> vendas@mesamobi.com</a>
              </div>
            </div>
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle>Envie uma mensagem</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="grid gap-4">
                  <div>
                    <label className="text-sm text-zinc-600" htmlFor="nome">Nome</label>
                    <Input id="nome" placeholder="Seu nome" className="mt-1 rounded-2xl" />
                  </div>
                  <div>
                    <label className="text-sm text-zinc-600" htmlFor="email">E-mail</label>
                    <Input id="email" type="email" placeholder="voce@email.com" className="mt-1 rounded-2xl" />
                  </div>
                  <div>
                    <label className="text-sm text-zinc-600" htmlFor="mensagem">Mensagem</label>
                    <Textarea id="mensagem" placeholder="Como podemos ajudar?" className="mt-1 rounded-2xl" rows={4} />
                  </div>
                  <Button type="button" className="rounded-2xl h-11">Enviar</Button>
                  <p className="text-xs text-zinc-500">* Formulário ilustrativo. Conecte seu backend ou serviço de formulários.</p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-10 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <p className="font-semibold">Mesa Mobi</p>
            <p className="text-sm text-zinc-600">A mesa dobrável pensada para o dia a dia do feirante.</p>
          </div>
          <div className="md:text-right text-sm text-zinc-600">
            <p>© {new Date().getFullYear()} Mesa Mobi. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
