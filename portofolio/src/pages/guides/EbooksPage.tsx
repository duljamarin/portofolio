import React from 'react';
import { ebooks } from '../../data/guides/ebooks';
import GuidePage from '../GuidePage';

const EbooksPage: React.FC = () => <GuidePage guide={ebooks} />;

export default EbooksPage;
