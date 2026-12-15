---
permalink: /team/
title: "Team"
# 添加学生时按入学年份填写，photo 选填，未填时显示姓氏。
students:
  - name: 岳沛呈
    year: 2024
    photo: /images/team/Yuepeicheng.jpg
    topic: 半监督遥感影像变化检测
  - name: 剡宇航
    year: 2024
    photo: /images/team/Yanyuhang.jpg
    topic: 遥感影像多源语义分割
  - name: 牛倩倩
    year: 2024
    photo: /images/team/Niuqianqian.jpg
    topic: 半监督遥感影像语义分割
  - name: 杨坤鹏
    year: 2025
    photo: /images/team/Yangkunpeng.jpg
    topic: 高光谱视频目标跟踪
  - name: 景雄雄
    year: 2025
    photo: /images/team/Jingxiongxiong.jpg
    topic: 遥感影像变化检测与描述
  - name: 李点
    year: 2025
    photo: /images/team/Lidian.jpg
    topic: 建筑物损伤评估
  - name: 常世达
    year: 2026
    photo: /images/team/Changshida.jpg
    topic: 开放词汇遥感影像语义分割
  - name: 刘江涛
    year: 2026
    photo: /images/team/Liujiangtao.jpg
    topic: 半监督遥感影像变化检测
  - name: 朱桢德
    year: 2026
    photo: /images/team/Zhuzhende.jpg
    topic: 高光谱视频目标跟踪
  - name: 贾翔宇
    year: 2026
    photo: /images/team/Jiaxiangyu.jpg
    topic: 遥感影像变化检测与描述
---

<link rel="stylesheet" href="{{ '/assets/css/team.css' | relative_url }}">

<section class="team-directory" aria-labelledby="masters-heading">
  <div class="team-heading">
    <h2 id="masters-heading">🎓 硕士研究生</h2>
    <span class="team-count">{{ page.students | size }} 人</span>
  </div>
  <div class="student-list">
    {% for student in page.students %}
      <article class="team-member">
        {% if student.photo %}
          <img class="student-photo" src="{{ student.photo | relative_url }}" width="64" height="76" alt="{{ student.name | escape }}的照片" loading="lazy">
        {% else %}
          <span class="student-photo" aria-hidden="true">{{ student.name | slice: 0 | escape }}</span>
        {% endif %}
        <div class="student-details">
          <h3>{{ student.name | escape }}</h3>
          <p class="student-topic">{{ student.topic | escape }}</p>
          <p class="student-year">{{ student.year }}</p>
        </div>
      </article>
    {% endfor %}
  </div>
</section>
