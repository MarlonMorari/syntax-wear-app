import homem from "@/assets/images/galeria-homem.jpg"
import modelo from "@/assets/images/galeria-modelo.jpg"
import tenisColorido from "@/assets/images/galeria-tenis-colorido.jpg"
import tenisCinza from "@/assets/images/galeria-tenis-cinza.jpg"
import tenisRoxo from "@/assets/images/galeria-tenis-roxo.jpg"
import tenisBrancoEPreto from "@/assets/images/galeria-tenis-branco-e-preto.jpg"
import { Button } from "../Button"

export const Gallery = () => {
    return (
        <section className="container px-2.5 py-5">
            <div className="grid grid-cols-2 grid-rows-[repeat(5,auto)] gap-2.5 [grid-template-areas:'highlight_highlight'_'sneaker-white_sneaker-white'_'model_sneaker-color'_'model_sneaker-silver'_'sneaker-purple_sneaker-purple'] lg:grid-cols-4 lg:grid-rows-[repeat(3,300px)] lg:gap-7.5 lg:[grid-template-areas:'highlight_highlight_sneaker-purple_sneaker-purple'_'highlight_highlight_model_sneaker-color'_'sneaker-white_sneaker-white_model_sneaker-silver']">
                <figure className="relative min-h-123.5 overflow-hidden rounded-[20px] [grid-area:highlight] lg:min-h-0">
                    <img className="absolute inset-0 h-full w-full object-cover" src={homem} alt="Modelo masculino usando tênis Syntax Wear" />
                    <figcaption className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
                        <h2 className="mb-2.5 text-xl font-medium leading-6 tracking-[0.08em]">Krypton One</h2>
                        <p className="mb-5 text-2xl leading-8 tracking-[0.08em]">Estilo urbano com atitude</p>
                        <div className="flex gap-2.5">
                            <Button variant="secondary" size="sm">Feminino</Button>
                            <Button variant="secondary" size="sm">Masculino</Button>
                        </div>
                    </figcaption>
                </figure>

                <figure className="relative min-h-47.5 overflow-hidden rounded-[20px] [grid-area:sneaker-purple] lg:min-h-0">
                    <img className="absolute inset-0 h-full w-full object-cover" src={tenisRoxo} alt="Tênis roxo com detalhes verdes" />
                </figure>

                <figure className="relative min-h-92.5 overflow-hidden rounded-[20px] [grid-area:model] lg:min-h-0">
                    <img className="absolute inset-0 h-full w-full object-cover" src={modelo} alt="Modelo feminina usando tênis coloridos" />
                </figure>

                <figure className="relative min-h-45 overflow-hidden rounded-[20px] [grid-area:sneaker-color] lg:min-h-0">
                    <img className="absolute inset-0 h-full w-full object-cover" src={tenisColorido} alt="Tênis esportivo colorido" />
                </figure>

                <figure className="relative min-h-47.5 overflow-hidden rounded-[20px] [grid-area:sneaker-white] lg:min-h-0">
                    <img className="absolute inset-0 h-full w-full object-cover" src={tenisBrancoEPreto} alt="Tênis branco e preto com detalhes azuis" />
                </figure>

                <figure className="relative min-h-45 overflow-hidden rounded-[20px] [grid-area:sneaker-silver] lg:min-h-0">
                    <img className="absolute inset-0 h-full w-full object-cover" src={tenisCinza} alt="Tênis esportivo cinza" />
                </figure>
            </div>
        </section>
    )
}