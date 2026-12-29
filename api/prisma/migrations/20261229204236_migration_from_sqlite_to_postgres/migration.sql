-- CreateTable
CREATE TABLE "demandes" (
    "id" TEXT NOT NULL,
    "recueLe" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "telephone" TEXT NOT NULL,
    "destination" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "personnes" INTEGER NOT NULL,
    "message" TEXT,
    "statut" TEXT NOT NULL DEFAULT 'nouvelle',

    CONSTRAINT "demandes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "abonnes" (
    "email" TEXT NOT NULL,

    CONSTRAINT "abonnes_pkey" PRIMARY KEY ("email")
);

-- CreateTable
CREATE TABLE "destinations" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "img" TEXT NOT NULL,
    "resume" TEXT NOT NULL,
    "aVoir" TEXT NOT NULL,
    "prix" INTEGER NOT NULL,
    "jours" INTEGER NOT NULL,

    CONSTRAINT "destinations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "departs" (
    "id" SERIAL NOT NULL,
    "destination" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "places" INTEGER NOT NULL,
    "prix" INTEGER NOT NULL,

    CONSTRAINT "departs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reservations" (
    "id" TEXT NOT NULL,
    "departId" INTEGER NOT NULL,
    "nom" TEXT NOT NULL,
    "telephone" TEXT NOT NULL,
    "personnes" INTEGER NOT NULL,
    "total" INTEGER NOT NULL,
    "acompte" INTEGER,
    "operateur" TEXT,
    "statut" TEXT NOT NULL,
    "expireLe" BIGINT NOT NULL,

    CONSTRAINT "reservations_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "departs" ADD CONSTRAINT "departs_destination_fkey" FOREIGN KEY ("destination") REFERENCES "destinations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reservations" ADD CONSTRAINT "reservations_departId_fkey" FOREIGN KEY ("departId") REFERENCES "departs"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
