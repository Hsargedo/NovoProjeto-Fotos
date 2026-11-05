
import { Component, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin } from 'rxjs';

interface UnsplashFoto {
  id: string;
  urls: {
    regular: string;
  };
  user: {
    name: string;
    links: {
      html: string;
    };
  };
}

interface UnsplashResposta {
  results: UnsplashFoto[];
}

interface Album {
  id: number;
  titulo: string;
  pesquisa: string;
  imagem: string;
  fotografo: string;
  linkFotografo: string;
}

@Component({
  selector: 'app-catalogo-fotos',
  templateUrl: './catalogo-fotos.html',
  styleUrl: './catalogo-fotos.css'
})
export class CatalogoFotos {

  private http = inject(HttpClient);

  // COLOQUE SUA ACCESS KEY AQUI
  private readonly accessKey = 'bjE8yRcMzRyH5zzxVPgzV8pDXJ11RpxwOVG_nFOQtfY';

  carregando = signal<boolean>(true);
  erro = signal<boolean>(false);

  albumSelecionado = signal<number | null>(null);

  albuns = signal<Album[]>([
    {
      id: 1,
      titulo: 'Gestantes',
      pesquisa: 'pregnancy maternity photoshoot',
      imagem: '',
      fotografo: '',
      linkFotografo: ''
    },
    {
      id: 2,
      titulo: 'Casamentos',
      pesquisa: 'wedding photography',
      imagem: '',
      fotografo: '',
      linkFotografo: ''
    },
    {
      id: 3,
      titulo: 'Família',
      pesquisa: 'family photography',
      imagem: '',
      fotografo: '',
      linkFotografo: ''
    },
    {
      id: 4,
      titulo: 'Natureza',
      pesquisa: 'beautiful nature landscape',
      imagem: '',
      fotografo: '',
      linkFotografo: ''
    },
    {
      id: 5,
      titulo: 'Infantil',
      pesquisa: 'children portrait photography',
      imagem: '',
      fotografo: '',
      linkFotografo: ''
    },
    {
      id: 6,
      titulo: 'Corporativo',
      pesquisa: 'professional business portrait',
      imagem: '',
      fotografo: '',
      linkFotografo: ''
    },
    {
      id: 7,
      titulo: 'Eventos',
      pesquisa: 'event photography celebration',
      imagem: '',
      fotografo: '',
      linkFotografo: ''
    },
    {
      id: 8,
      titulo: 'Ensaios',
      pesquisa: 'portrait photoshoot',
      imagem: '',
      fotografo: '',
      linkFotografo: ''
    }
  ]);

  constructor() {
    this.carregarAlbuns();
  }

  carregarAlbuns(): void {

    this.carregando.set(true);
    this.erro.set(false);

   if (!this.accessKey) {
      console.error('Informe sua Access Key da Unsplash.');

      this.erro.set(true);
      this.carregando.set(false);
      return;
    }

    const requisicoes = this.albuns().map(album =>
      this.http.get<UnsplashResposta>(
        'https://api.unsplash.com/search/photos',
        {
          params: {
            query: album.pesquisa,
            per_page: '1',
            orientation: 'landscape'
          },
          headers: {
            Authorization: `Client-ID ${this.accessKey}`
          }
        }
      )
    );

    forkJoin(requisicoes).subscribe({

      next: (respostas) => {

        const albunsAtualizados: Album[] =
          this.albuns().map((album, index) => {

            const foto = respostas[index].results[0];

            return {
              ...album,
              imagem: foto?.urls?.regular ?? '',
              fotografo: foto?.user?.name ?? '',
              linkFotografo: foto?.user?.links?.html ?? ''
            };

          });

        this.albuns.set(albunsAtualizados);

        this.carregando.set(false);

      },

      error: (erro) => {

        console.error('Erro ao carregar álbuns:', erro);
        console.log('Status HTTP:', erro.status);
        console.log('Mensagem:', erro.message);
        console.log('Resposta da API:', erro.error);

        this.erro.set(true);
        this.carregando.set(false);

      }

    });

  }

  selecionarAlbum(id: number): void {
    this.albumSelecionado.set(id);
  }

}
