import type { Metadata } from 'next';
import { produto } from '@/lib/product';
import ProductView from '@/components/ProductView';

export const metadata: Metadata = {
  title: 'Rash Guard Manga Longa — Orkciu',
  description: produto.descricao,
};

export default function ProdutoPage() {
  return <ProductView produto={produto} />;
}
