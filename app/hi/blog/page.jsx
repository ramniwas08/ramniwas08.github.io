import {getPosts, languages} from '../../../lib/blog';
import {BlogIndex} from '../../../components/blog-index';

const title = 'हिन्दी ब्लॉग | रामनिवास सहारण';
const description = 'Shopify पर पैक बेचने से लेकर स्कूल ऐप बनवाने तक, मेरे काम से जुड़े सवाल और उदाहरण।';
export const metadata = {title: {absolute: title}, description, alternates: {canonical: '/hi/blog/', languages: languages()}, openGraph: {title, description, locale: 'hi_IN', url: '/hi/blog/'}};

// Lists every Hindi edition, including posts originally published in Hindi.
export default function HindiBlog() {
  return <BlogIndex lang="hi" posts={getPosts('hi')} page={1}/>;
}
