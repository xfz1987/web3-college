import { Suspense } from 'react';
import { CM } from "./CM";
import SM from './SM';

export default function Home() {
	return <div>
		<h2>trpc use in client component</h2>
		<CM />
		<h2>trpc use in server component</h2>
		<Suspense fallback={<div>loading</div>}>
			<SM />
		</Suspense>
		
	</div>;
}
