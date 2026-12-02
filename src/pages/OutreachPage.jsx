import React from 'react';
import Outreach from '../components/Outreach';
import Donations from '../components/Donations';
import usePageTitle from '../components/usePageTitle';
import { OUTREACH as O } from '../data';

export default function OutreachPage() {
  usePageTitle(`${O.edition} ${O.title} | Al-Wustaa Charitable Foundation`);
  return (
    <>
      <Outreach standalone />
      <Donations />
    </>
  );
}
