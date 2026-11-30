import type { ImageMetadata } from 'astro';
import heroPcImg from '../assets/images/home-pc.webp';
import montagemImg from '../assets/images/home-services-montagem.webp';
import manutencaoImg from '../assets/images/home-services-manutencao.webp';
import upgradeImg from '../assets/images/home-services-upgrade.webp';
import notebookImg from '../assets/images/home-services-manutencaonotebook.webp';
import backupImg from '../assets/images/home-services-backup.webp';
import montagemPcsImg from '../assets/images/home-serviceshardware-montagempcs.webp';
import customBuildImg from '../assets/images/home-serviceshardware-montagempersonalizada.webp';

export interface SiteImageEntry {
  image: ImageMetadata;
  alt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: ImageMetadata;
  alt: string;
}

/**
 * Mapeamento centralizado das imagens reais da RECUPERATECH.
 * Todas as imagens em src/assets/images/ são otimizadas automaticamente pelo Astro (WebP/lazy-load).
 */
export const SITE_IMAGES = {
  hero: {
    image: heroPcImg,
    alt: 'Computador gamer com gabinete preto e iluminação vermelha em ambiente escuro profissional',
  },
  montagem: {
    image: montagemImg,
    alt: 'Montagem técnica de componentes em placa-mãe sobre bancada profissional da RECUPERATECH',
  },
  manutencao: {
    image: manutencaoImg,
    alt: 'Computador desktop aberto sobre bancada técnica para limpeza interna e revisão',
  },
  upgrade: {
    image: upgradeImg,
    alt: 'Unidade SSD NVMe e módulos de memória RAM para upgrade de desempenho',
  },
  notebook: {
    image: notebookImg,
    alt: 'Notebook aberto em bancada técnica com ferramentas de precisão para manutenção',
  },
  backup: {
    image: backupImg,
    alt: 'Backup e diagnóstico de armazenamento para proteção e recuperação de dados',
  },
  montagemPcs: {
    image: montagemPcsImg,
    alt: 'Computador montado e configurado com foco em organização interna e estabilidade',
  },
  custom: {
    image: customBuildImg,
    alt: 'Gabinete personalizado com water cooler, organização de cabos e iluminação vermelha e branca',
  },
} as const satisfies Record<string, SiteImageEntry>;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Setup Gamer com Iluminação Vermelha',
    category: 'Montagem Personalizada',
    image: SITE_IMAGES.hero.image,
    alt: SITE_IMAGES.hero.alt,
  },
  {
    id: 'gal-2',
    title: 'Montagem em Bancada Técnica',
    category: 'Montagem de PCs',
    image: SITE_IMAGES.montagem.image,
    alt: SITE_IMAGES.montagem.alt,
  },
  {
    id: 'gal-3',
    title: 'Limpeza Interna e Manutenção',
    category: 'Manutenção Preventiva',
    image: SITE_IMAGES.manutencao.image,
    alt: SITE_IMAGES.manutencao.alt,
  },
  {
    id: 'gal-4',
    title: 'Upgrade de SSD NVMe e Memória RAM',
    category: 'Upgrades de Hardware',
    image: SITE_IMAGES.upgrade.image,
    alt: SITE_IMAGES.upgrade.alt,
  },
  {
    id: 'gal-5',
    title: 'Assistência Técnica para Notebooks',
    category: 'Manutenção de Notebooks',
    image: SITE_IMAGES.notebook.image,
    alt: SITE_IMAGES.notebook.alt,
  },
  {
    id: 'gal-6',
    title: 'Water Cooler e Organização de Cabos',
    category: 'Personalização',
    image: SITE_IMAGES.custom.image,
    alt: SITE_IMAGES.custom.alt,
  },
];
