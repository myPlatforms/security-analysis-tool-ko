import Layout from '@theme/Layout';
import { JSX } from 'react';
import Button from '../components/Button';


const Hero = () => {
  return (
    <div className="px-4 md:px-10 min-h-screen flex flex-col justify-center items-center w-full">
      {/* Logo & Title Section */}
      <div className="relative w-full flex flex-col items-center">
        <div className="flex flex-row items-center justify-center w-full max-w-3xl relative z-10">
          {/* Logo Left */}
          <div className="flex-shrink-0 mr-6">
            <img src="img/logo.svg" alt="SAT Logo" className="w-40 md:w-48" />
          </div>
          {/* Title Right */}
          <h1 className="text-4xl md:text-5xl font-bold text-left mb-0">
            <span>SAT - Security</span>
            <span className="block">Analysis Tool</span>
          </h1>
        </div>
      </div>

      {/* Provided by */}
      <p className="text-center text-gray-600 dark:text-gray-500 mt-4 mb-2">
        제공: <a href="https://github.com/databricks-industry-solutions" className="underline text-blue-500 hover:text-blue-700">Databricks Industry Solutions</a>
      </p>

      {/* Description */}
      <p className="text-lg text-center text-balance mb-8">
        SAT는 Databricks 계정 및 워크스페이스 구성을 분석하여, Databricks 보안 모범사례를 따르도록 권고 사항을 제공합니다. <br/>
        <span className="text-sm text-gray-500">(Databricks 공식 문서의 비공식 한글 번역본)</span>
      </p>

      {/* Call to Action Buttons */}
      <div className="mt-6 flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4">
        <Button
          variant="secondary"
          outline={true}
          link="/docs/motivation"
          size="large"
          label={"개요"}
          className="w-full md:w-auto"
        />
        <Button
          variant="secondary"
          outline={true}
          link="/docs/functionality"
          size="large"
          label={"기능"}
          className="w-full md:w-auto"
        />
        <Button
          variant="secondary"
          outline={true}
          link="/docs/installation"
          size="large"
          label={"설치"}
          className="w-full md:w-auto"
        />
        <Button
          variant="secondary"
          outline={true}
          link="/docs/usage"
          size="large"
          label={"사용법"}
          className="w-full md:w-auto"
        />
        <Button
          variant="secondary"
          outline={true}
          link="/docs/faq"
          size="large"
          label={"FAQ"}
          className="w-full md:w-auto"
        />
        <Button
          variant="secondary"
          outline={true}
          link="/docs/troubleshooting"
          size="large"
          label={"문제 해결"}
          className="w-full md:w-auto"
        />
      </div>
    </div>
  );
};



export default function Home(): JSX.Element {
  return (
    <Layout>
      <main>
        <div className='flex justify-center mx-auto'>
          <div className='max-w-screen-lg'>
            <Hero />
          </div>
        </div>
      </main>
    </Layout>
  );
}
