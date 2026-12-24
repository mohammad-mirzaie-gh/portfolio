import { notFound } from "next/navigation";

// any other address under /fa gets the Persian 404
export default function Unknown() {
  notFound();
}
