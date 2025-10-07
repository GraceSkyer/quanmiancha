import { Search, Shield, FileCheck, Users, Building2, CheckCircle, Clock, Lock, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Shield className="w-8 h-8 text-primary-600" />
              <h1 className="text-2xl font-bold text-gray-900">全面查</h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#services" className="text-gray-600 hover:text-primary-600 transition">服务项目</a>
              <a href="#features" className="text-gray-600 hover:text-primary-600 transition">核心优势</a>
              <a href="#about" className="text-gray-600 hover:text-primary-600 transition">关于我们</a>
              <a href="#contact" className="text-gray-600 hover:text-primary-600 transition">联系我们</a>
            </div>
            <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition">
              立即查询
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-primary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              专业的第三方背景调查与信息存证平台
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              提供个人与企业多维背景调查服务，助力企业降低用人风险，保障交易安全
            </p>
            <div className="flex justify-center gap-4">
              <button className="bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-700 transition flex items-center gap-2">
                <Search className="w-5 h-5" />
                开始调查
              </button>
              <button className="bg-white text-primary-600 px-8 py-3 rounded-lg text-lg font-semibold border-2 border-primary-600 hover:bg-primary-50 transition">
                了解更多
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">我们的服务</h3>
            <p className="text-gray-600">全方位的背景调查解决方案</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border border-blue-100 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">个人背景调查</h4>
              <p className="text-gray-600 mb-4">
                身份核实、学历验证、工作履历、信用记录等多维度个人信息调查
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  身份认证
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  学历验证
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  履历核查
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-xl border border-indigo-100 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6 text-indigo-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">企业背景调查</h4>
              <p className="text-gray-600 mb-4">
                企业工商信息、资质认证、经营状况、信用评级等企业信息核查
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  工商信息
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  资质认证
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  信用评级
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-xl border border-purple-100 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <FileCheck className="w-6 h-6 text-purple-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">信息存证服务</h4>
              <p className="text-gray-600 mb-4">
                重要信息区块链存证，保障数据真实性和法律效力
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  区块链存证
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  时间戳认证
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  法律效力
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-white p-6 rounded-xl border border-cyan-100 hover:shadow-lg transition">
              <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-cyan-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">尽职调查</h4>
              <p className="text-gray-600 mb-4">
                投资、并购、合作前的全面尽职调查服务
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  财务调查
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  法律调查
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  商业调查
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">核心优势</h3>
            <p className="text-gray-600">为什么选择全面查</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Clock className="w-8 h-8 text-primary-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3 text-center">快速响应</h4>
              <p className="text-gray-600 text-center">
                7×24小时在线服务，最快24小时内完成调查报告
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Lock className="w-8 h-8 text-primary-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3 text-center">安全保密</h4>
              <p className="text-gray-600 text-center">
                严格的信息安全管理体系，确保客户隐私绝对安全
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Shield className="w-8 h-8 text-primary-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3 text-center">专业可靠</h4>
              <p className="text-gray-600 text-center">
                10年行业经验，服务超过10000+企业客户
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">10+</div>
              <div className="text-primary-100">行业经验（年）</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-primary-100">服务企业</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500,000+</div>
              <div className="text-primary-100">调查案例</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.8%</div>
              <div className="text-primary-100">客户满意度</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">立即开始您的背景调查</h3>
          <p className="text-xl text-gray-600 mb-8">
            专业团队为您提供一对一服务，保障您的用人与合作安全
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-700 transition">
              在线咨询
            </button>
            <button className="bg-gray-100 text-gray-900 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-200 transition">
              电话：400-123-4567
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Shield className="w-6 h-6 text-primary-400" />
                <h3 className="text-white text-lg font-semibold">全面查</h3>
              </div>
              <p className="text-sm text-gray-400">
                专业的第三方背景调查与信息存证平台
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">服务项目</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">个人背景调查</a></li>
                <li><a href="#" className="hover:text-white transition">企业背景调查</a></li>
                <li><a href="#" className="hover:text-white transition">信息存证服务</a></li>
                <li><a href="#" className="hover:text-white transition">尽职调查</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">关于我们</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">公司简介</a></li>
                <li><a href="#" className="hover:text-white transition">资质认证</a></li>
                <li><a href="#" className="hover:text-white transition">合作伙伴</a></li>
                <li><a href="#" className="hover:text-white transition">联系我们</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">联系方式</h4>
              <ul className="space-y-2 text-sm">
                <li>电话：400-123-4567</li>
                <li>邮箱：info@quanmiancha.com</li>
                <li>地址：北京市朝阳区xxx大厦</li>
              </ul>
            </div>
          </div>
          
          {/* 友情链接 */}
          <div className="border-t border-gray-800 pt-8 mb-8">
            <h4 className="text-white font-semibold mb-4">友情链接</h4>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link href="#" className="hover:text-white transition">企查查</Link>
              <Link href="#" className="hover:text-white transition">天眼查</Link>
              <Link href="#" className="hover:text-white transition">启信宝</Link>
              <Link href="#" className="hover:text-white transition">国家企业信用信息公示系统</Link>
              <Link href="#" className="hover:text-white transition">中国裁判文书网</Link>
              <Link href="#" className="hover:text-white transition">全国法院被执行人信息查询</Link>
              <Link href="#" className="hover:text-white transition">中国执行信息公开网</Link>
              <Link href="#" className="hover:text-white transition">征信中心</Link>
              <Link href="#" className="hover:text-white transition">学信网</Link>
              <Link href="#" className="hover:text-white transition">知识产权局</Link>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 全面查 版权所有 | 京ICP备xxxxxxxx号 | 增值电信业务经营许可证：京B2-xxxxxxxx</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

