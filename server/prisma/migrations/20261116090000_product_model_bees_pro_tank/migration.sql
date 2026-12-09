-- Model baru Bees Pro dan Tank (aditif, non-destruktif: hanya menambah nilai enum).
ALTER TYPE "ProductModel" ADD VALUE IF NOT EXISTS 'BEES_PRO' BEFORE 'ATHENA';
ALTER TYPE "ProductModel" ADD VALUE IF NOT EXISTS 'TANK' BEFORE 'EDPOWER';
